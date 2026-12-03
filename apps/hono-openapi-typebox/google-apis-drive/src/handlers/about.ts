import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { AboutSchema } from '../components'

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

export const aboutHandler = new Hono().get(
  '/about',
  describeRoute({
    description: "Gets information about the user, the user's Drive, and system capabilities.",
    operationId: 'drive.about.get',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(toStandardSchemaV1(AboutSchema)) } },
        description: 'Successful response',
      },
    },
    security: [
      {
        Oauth2: ['https://www.googleapis.com/auth/drive'],
        Oauth2c: ['https://www.googleapis.com/auth/drive'],
      },
      {
        Oauth2: ['https://www.googleapis.com/auth/drive.appdata'],
        Oauth2c: ['https://www.googleapis.com/auth/drive.appdata'],
      },
      {
        Oauth2: ['https://www.googleapis.com/auth/drive.file'],
        Oauth2c: ['https://www.googleapis.com/auth/drive.file'],
      },
      {
        Oauth2: ['https://www.googleapis.com/auth/drive.metadata'],
        Oauth2c: ['https://www.googleapis.com/auth/drive.metadata'],
      },
      {
        Oauth2: ['https://www.googleapis.com/auth/drive.metadata.readonly'],
        Oauth2c: ['https://www.googleapis.com/auth/drive.metadata.readonly'],
      },
      {
        Oauth2: ['https://www.googleapis.com/auth/drive.photos.readonly'],
        Oauth2c: ['https://www.googleapis.com/auth/drive.photos.readonly'],
      },
      {
        Oauth2: ['https://www.googleapis.com/auth/drive.readonly'],
        Oauth2c: ['https://www.googleapis.com/auth/drive.readonly'],
      },
    ],
    tags: ['about'],
  }),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({
        alt: Type.Optional(Type.Literal('json')),
        fields: Type.Optional(Type.String()),
        key: Type.Optional(Type.String()),
        oauth_token: Type.Optional(Type.String()),
        prettyPrint: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        quotaUser: Type.Optional(Type.String()),
        userIp: Type.Optional(Type.String()),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
