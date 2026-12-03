import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  EdgegroupsDecoratedEdgeGroupSchema,
  EdgegroupsEdgeGroupCreatePayloadSchema,
  EdgegroupsEdgeGroupUpdatePayloadSchema,
  PortainerEdgeGroupSchema,
} from '../components'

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

export const edgeGroupsHandler = new Hono()
  .get(
    '/edge_groups',
    describeRoute({
      description: '**Access policy**: administrator',
      operationId: 'EdgeGroupList',
      responses: {
        '200': {
          description: 'EdgeGroups',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(EdgegroupsDecoratedEdgeGroupSchema))),
            },
          },
        },
        '500': { description: 'Internal Server Error' },
        '503': { description: 'Edge compute features are disabled' },
      },
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
      summary: 'list EdgeGroups',
      tags: ['edge_groups'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/edge_groups',
    describeRoute({
      description: '**Access policy**: administrator',
      operationId: 'EdgeGroupCreate',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PortainerEdgeGroupSchema)) },
          },
        },
        '500': { description: 'Internal Server Error' },
        '503': { description: 'Edge compute features are disabled' },
      },
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
      summary: 'Create an EdgeGroup',
      tags: ['edge_groups'],
    }),
    validator('json', toStandardSchemaV1(EdgegroupsEdgeGroupCreatePayloadSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/edge_groups/:id',
    describeRoute({
      description: '**Access policy**: administrator',
      operationId: 'EdgeGroupInspect',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PortainerEdgeGroupSchema)) },
          },
        },
        '500': { description: 'Internal Server Error' },
        '503': { description: 'Edge compute features are disabled' },
      },
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
      summary: 'Inspects an EdgeGroup',
      tags: ['edge_groups'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/edge_groups/:id',
    describeRoute({
      description: '**Access policy**: administrator',
      operationId: 'EdgeGroupUpdate',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PortainerEdgeGroupSchema)) },
          },
        },
        '500': { description: 'Internal Server Error' },
        '503': { description: 'Edge compute features are disabled' },
      },
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
      summary: 'Updates an EdgeGroup',
      tags: ['edge_groups'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(EdgegroupsEdgeGroupUpdatePayloadSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/edge_groups/:id',
    describeRoute({
      description: '**Access policy**: administrator',
      operationId: 'EdgeGroupDelete',
      responses: {
        '204': { description: 'No Content' },
        '409': { description: 'Edge group is in use by an Edge stack, Edge job or Workflow' },
        '500': { description: 'Server error' },
        '503': { description: 'Edge compute features are disabled' },
      },
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
      summary: 'Deletes an EdgeGroup',
      tags: ['edge_groups'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
