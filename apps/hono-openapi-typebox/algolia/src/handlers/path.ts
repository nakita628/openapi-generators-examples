import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  BadRequestResponse,
  FeatureNotEnabledResponse,
  MethodNotAllowedResponse,
  IndexNotFoundResponse,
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

export const pathHandler = new Hono()
  .get(
    '/:path',
    describeRoute({
      operationId: 'customGet',
      summary: 'Send requests to the Algolia REST API',
      description: 'This method lets you send requests to the Algolia REST API.',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Object({}))) },
          },
        },
        '400': BadRequestResponse,
        '402': FeatureNotEnabledResponse,
        '403': MethodNotAllowedResponse,
        '404': IndexNotFoundResponse,
      },
      tags: ['search'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ path: Type.String({ examples: ['/keys'] }) })),
    ),
    validator('query', toStandardSchemaV1(Type.Object({ parameters: Type.Optional(Type.Any()) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:path',
    describeRoute({
      operationId: 'customPut',
      summary: 'Send requests to the Algolia REST API',
      description: 'This method lets you send requests to the Algolia REST API.',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Object({}))) },
          },
        },
        '400': BadRequestResponse,
        '402': FeatureNotEnabledResponse,
        '403': MethodNotAllowedResponse,
        '404': IndexNotFoundResponse,
      },
      tags: ['search'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ path: Type.String({ examples: ['/keys'] }) })),
    ),
    validator('query', toStandardSchemaV1(Type.Object({ parameters: Type.Optional(Type.Any()) }))),
    validator('json', toStandardSchemaV1(Type.Object({}))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:path',
    describeRoute({
      operationId: 'customPost',
      summary: 'Send requests to the Algolia REST API',
      description: 'This method lets you send requests to the Algolia REST API.',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Object({}))) },
          },
        },
        '400': BadRequestResponse,
        '402': FeatureNotEnabledResponse,
        '403': MethodNotAllowedResponse,
        '404': IndexNotFoundResponse,
      },
      tags: ['search'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ path: Type.String({ examples: ['/keys'] }) })),
    ),
    validator('query', toStandardSchemaV1(Type.Object({ parameters: Type.Optional(Type.Any()) }))),
    validator('json', toStandardSchemaV1(Type.Object({}))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:path',
    describeRoute({
      operationId: 'customDelete',
      summary: 'Send requests to the Algolia REST API',
      description: 'This method lets you send requests to the Algolia REST API.',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Object({}))) },
          },
        },
        '400': BadRequestResponse,
        '402': FeatureNotEnabledResponse,
        '403': MethodNotAllowedResponse,
        '404': IndexNotFoundResponse,
      },
      tags: ['search'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ path: Type.String({ examples: ['/keys'] }) })),
    ),
    validator('query', toStandardSchemaV1(Type.Object({ parameters: Type.Optional(Type.Any()) }))),
    (c) => { throw new Error('Not implemented') },
  )
