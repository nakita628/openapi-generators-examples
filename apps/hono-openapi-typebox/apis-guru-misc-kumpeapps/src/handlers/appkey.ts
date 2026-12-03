import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { InlineResponse201Schema, InlineResponse202Schema } from '../components'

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

export const appkeyHandler = new Hono()
  .put(
    '/appkey',
    describeRoute({
      deprecated: true,
      description: 'Pass your app key to deactivate the key',
      operationId: 'appkey_put',
      responses: {
        '202': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InlineResponse202Schema)) },
          },
          description: 'App key deactivated',
        },
      },
      security: [{ app_key: [] }],
      summary: 'Deactivate app key',
      tags: ['authentication'],
    }),
    validator('query', toStandardSchemaV1(Type.Object({ app_key: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appkey',
    describeRoute({
      deprecated: true,
      description: 'Request a new app key by passing username and password for app account',
      operationId: 'appkey_post',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InlineResponse201Schema)) },
          },
          description: 'app key created',
        },
      },
      security: [],
      summary: 'Request app key',
      tags: ['authentication'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          username: Type.String(),
          password: Type.String(),
          supportsYubikey: Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/appkey',
    describeRoute({
      deprecated: true,
      description:
        'Pass an app key to mark it as compromised. This may be submitted by the app owner or a concerned party that has optained the compromised app key.',
      operationId: 'appkey_patch',
      responses: {
        '202': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InlineResponse202Schema)) },
          },
          description: 'App key deactivated',
        },
      },
      security: [],
      summary: 'Compromise app key',
      tags: ['authentication'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ app_key: Type.String(), comments: Type.Optional(Type.String()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
