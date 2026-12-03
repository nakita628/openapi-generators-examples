import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  AddTriggerRequestSchema,
  AddTriggerResponseSchema,
  ErrorResponseSchema,
  GetAllTriggersResponseSchema,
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

export const triggersHandler = new Hono()
  .get(
    '/triggers',
    describeRoute({
      description: '',
      operationId: 'getAllTriggers',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetAllTriggersResponseSchema)),
            },
          },
          description: 'successful operation',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Invalid input',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Bad credentials',
        },
      },
      summary: 'Get all triggers you have access to',
      tags: ['triggers'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/triggers',
    describeRoute({
      description: '',
      operationId: 'addTrigger',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AddTriggerResponseSchema)) },
          },
          description: 'successful add operation',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Invalid input',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Bad credentials',
        },
      },
      summary: 'Setup a trigger',
      tags: ['triggers'],
    }),
    validator('json', toStandardSchemaV1(AddTriggerRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/triggers/:trigger',
    describeRoute({
      operationId: 'updateTrigger',
      responses: {
        '200': { description: 'Successful update operation' },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Failure',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Bad credentials',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Key not found',
        },
      },
      summary: 'Update a trigger',
      tags: ['triggers'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ trigger: Type.String() }))),
    validator('json', toStandardSchemaV1(AddTriggerRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/triggers/:trigger',
    describeRoute({
      operationId: 'deleteTrigger',
      responses: {
        '204': { description: 'Successful delete operation' },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Failure',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Bad credentials',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Key not found',
        },
      },
      summary: 'Delete a trigger',
      tags: ['triggers'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ trigger: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
