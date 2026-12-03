import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ClientErrorSchema,
  ShieldListSchema,
  ShieldListsSchema,
  ShieldListsCreateSchema,
  ShieldListsUpdateSchema,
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

export const shieldListsHandler = new Hono()
  .get(
    '/shield_lists',
    describeRoute({
      operationId: 'get_shield_lists_v2025.0',
      summary: 'Get all shield lists in enterprise',
      description: 'Retrieves all shield lists in the enterprise.',
      responses: {
        '200': {
          description: 'Returns the list of shield list objects.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ShieldListsSchema)) },
          },
        },
      },
      tags: ['Shield lists'],
    }),
    validator('header', toStandardSchemaV1(Type.Object({ 'box-version': Type.Literal('2025.0') }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/shield_lists',
    describeRoute({
      operationId: 'post_shield_lists_v2025.0',
      summary: 'Create shield list',
      description: 'Creates a shield list.',
      responses: {
        '200': {
          description: 'Returns the shield list object.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ShieldListSchema)) },
          },
        },
        '409': {
          description: 'The shield list with this name already exists.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
      },
      tags: ['Shield lists'],
    }),
    validator('header', toStandardSchemaV1(Type.Object({ 'box-version': Type.Literal('2025.0') }))),
    validator('json', toStandardSchemaV1(ShieldListsCreateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/shield_lists/:shield_list_id',
    describeRoute({
      operationId: 'get_shield_lists_id_v2025.0',
      summary: 'Get single shield list by shield list id',
      description: 'Retrieves a single shield list by its ID.',
      responses: {
        '200': {
          description: 'Returns the shield list object.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ShieldListSchema)) },
          },
        },
        '404': {
          description: 'The shield list was not found.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
      },
      tags: ['Shield lists'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ shield_list_id: Type.String() }))),
    validator('header', toStandardSchemaV1(Type.Object({ 'box-version': Type.Literal('2025.0') }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/shield_lists/:shield_list_id',
    describeRoute({
      operationId: 'put_shield_lists_id_v2025.0',
      summary: 'Update shield list',
      description: 'Updates a shield list.',
      responses: {
        '200': {
          description: 'Returns the shield list object.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ShieldListSchema)) },
          },
        },
        '404': {
          description: 'The shield list was not found.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        '409': {
          description: 'The shield list with this name already exists.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
      },
      tags: ['Shield lists'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ shield_list_id: Type.String() }))),
    validator('header', toStandardSchemaV1(Type.Object({ 'box-version': Type.Literal('2025.0') }))),
    validator('json', toStandardSchemaV1(ShieldListsUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/shield_lists/:shield_list_id',
    describeRoute({
      operationId: 'delete_shield_lists_id_v2025.0',
      summary: 'Delete single shield list by shield list id',
      description: 'Delete a single shield list by its ID.',
      responses: {
        '204': { description: 'Shield List correctly removed. No content in response.' },
        '400': {
          description: 'The shield list is assigned to some rules and cannot be removed.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
        '404': {
          description: 'The shield list was not found.',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
      },
      tags: ['Shield lists'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ shield_list_id: Type.String() }))),
    validator('header', toStandardSchemaV1(Type.Object({ 'box-version': Type.Literal('2025.0') }))),
    (c) => { throw new Error('Not implemented') },
  )
