import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { EntryInfoResponseSchema, ErrorResponseSchema, InfoResponseSchema } from '../components'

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

export const infoHandler = new Hono()
  .get(
    '/info',
    describeRoute({
      operationId: 'get_info_info_get',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InfoResponseSchema)) },
          },
          description: 'Successful Response',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Bad Request',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Not Found',
        },
        '422': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unprocessable Entity',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Internal Server Error',
        },
        '501': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Not Implemented',
        },
        '553': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Version Not Supported',
        },
      },
      summary: 'Get Info',
      tags: ['Info'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/info/:entry',
    describeRoute({
      operationId: 'get_entry_info_info__entry__get',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(EntryInfoResponseSchema)) },
          },
          description: 'Successful Response',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Bad Request',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Not Found',
        },
        '422': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Unprocessable Entity',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Internal Server Error',
        },
        '501': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Not Implemented',
        },
        '553': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) },
          },
          description: 'Version Not Supported',
        },
      },
      summary: 'Get Entry Info',
      tags: ['Info'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ entry: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
