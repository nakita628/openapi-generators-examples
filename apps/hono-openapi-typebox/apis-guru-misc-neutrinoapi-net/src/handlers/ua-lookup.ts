import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { APIErrorSchema, UALookupResponseSchema } from '../components'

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

export const uaLookupHandler = new Hono().get(
  '/ua-lookup',
  describeRoute({
    deprecated: false,
    description:
      'Parse, validate and get detailed user-agent information from a user agent string or from client hints',
    operationId: 'UALookup',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(UALookupResponseSchema)) },
        },
        description: '',
        headers: {},
      },
      '400': {
        content: { 'application/json': { schema: resolver(toStandardSchemaV1(APIErrorSchema)) } },
        description: 'Your API request has been rejected. Check error code for details',
      },
      '403': {
        content: { 'application/json': { schema: resolver(toStandardSchemaV1(APIErrorSchema)) } },
        description: 'You have failed to authenticate',
      },
      '500': {
        content: { 'application/json': { schema: resolver(toStandardSchemaV1(APIErrorSchema)) } },
        description: 'We messed up, sorry! Your request has caused a fatal exception',
      },
      default: {
        content: { 'application/json': { schema: resolver(toStandardSchemaV1(APIErrorSchema)) } },
        description: 'We messed up, sorry! Your request has caused an error',
      },
    },
    summary: 'UA Lookup',
    tags: ['Data Tools'],
  }),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({
        ua: Type.String(),
        'ua-version': Type.Optional(Type.String()),
        'ua-platform': Type.Optional(Type.String()),
        'ua-platform-version': Type.Optional(Type.String()),
        'ua-mobile': Type.Optional(Type.String()),
        'device-model': Type.Optional(Type.String()),
        'device-brand': Type.Optional(Type.String()),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
