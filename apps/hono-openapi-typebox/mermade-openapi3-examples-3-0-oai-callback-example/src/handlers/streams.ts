import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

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

export const streamsHandler = new Hono().post(
  '/streams',
  describeRoute({
    description: 'subscribes a client to receive out-of-band data',
    responses: {
      '201': {
        description: 'subscription successfully created',
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Object(
                  {
                    subscriptionId: Type.String({
                      description: 'this unique identifier allows management of the subscription',
                      examples: ['2531329f-fb09-4ef7-887e-84e648214436'],
                    }),
                  },
                  { description: 'subscription information' },
                ),
              ),
            ),
          },
        },
      },
    },
  }),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({
        callbackUrl: Type.String({ format: 'uri', examples: ['https://tonys-server.com'] }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
