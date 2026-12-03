import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { HookTypeSchema, HookSchema, ErrorResponse } from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const hooksHandler = new Hono()
  .get(
    '/hooks',
    describeRoute({
      operationId: 'listHooksBySiteId',
      summary: "List a site's outgoing hooks",
      description:
        'Returns the outgoing hooks for a site. Pass `form_id` or `event` to filter the results.',
      tags: ['hook'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(HookSchema))) },
          },
        },
        default: ErrorResponse,
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          site_id: Type.String(),
          form_id: Type.Optional(Type.String()),
          event: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/hooks',
    describeRoute({
      operationId: 'createHookBySiteId',
      summary: 'Create an outgoing hook',
      tags: ['hook'],
      responses: {
        '201': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(HookSchema)) } },
        },
        default: ErrorResponse,
      },
    }),
    validator('query', toStandardSchemaV1(Type.Object({ site_id: Type.String() }))),
    validator('json', toStandardSchemaV1(HookSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/hooks/:hook_id',
    describeRoute({
      operationId: 'getHook',
      summary: 'Get an outgoing hook',
      tags: ['hook'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(HookSchema)) } },
        },
        default: ErrorResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ hook_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/hooks/:hook_id',
    describeRoute({
      operationId: 'updateHook',
      summary: 'Update an outgoing hook',
      tags: ['hook'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(HookSchema)) } },
        },
        default: ErrorResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ hook_id: Type.String() }))),
    validator('json', toStandardSchemaV1(HookSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/hooks/:hook_id',
    describeRoute({
      operationId: 'deleteHook',
      summary: 'Delete an outgoing hook',
      tags: ['hook'],
      responses: { '204': { description: 'No content' } },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ hook_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/hooks/:hook_id/enable',
    describeRoute({
      operationId: 'enableHook',
      summary: 'Re-enable an outgoing hook',
      description: 'Re-enables an outgoing hook that was disabled after repeated delivery errors.',
      tags: ['hook'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(HookSchema)) } },
        },
        default: ErrorResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ hook_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/hooks/types',
    describeRoute({
      operationId: 'listHookTypes',
      summary: 'List outgoing hook types',
      description:
        'Returns the available outgoing hook types. When `site_id` is given, returns only the types available to that site.',
      tags: ['hookType'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(HookTypeSchema))),
            },
          },
        },
        default: ErrorResponse,
      },
    }),
    validator('query', toStandardSchemaV1(Type.Object({ site_id: Type.Optional(Type.String()) }))),
    (c) => { throw new Error('Not implemented') },
  )
