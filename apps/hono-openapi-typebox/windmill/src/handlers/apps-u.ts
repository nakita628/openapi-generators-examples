import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { AppWithLastVersionSchema, EmbedTokenResponseSchema, GuestEntrySchema } from '../components'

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

export const appsUHandler = new Hono()
  .get(
    '/apps_u/guest_entry_by_custom_path/:custom_path',
    describeRoute({
      summary: 'whether the app behind a custom path admits guests',
      description:
        "The custom-path counterpart of `getGuestEntry`. Unauthenticated; 404 unless the app's execution mode is `guest`, and never on a deployment where guests are unavailable (the shared cloud). Returns the workspace too, since a custom URL may not carry it.",
      operationId: 'getGuestEntryByCustomPath',
      tags: ['app'],
      responses: {
        '200': {
          description: 'the app is open to guests',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GuestEntrySchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ custom_path: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apps_u/public_app_by_custom_path/:custom_path',
    describeRoute({
      summary: 'get public app by custom path',
      operationId: 'getPublicAppByCustomPath',
      tags: ['app'],
      responses: {
        '200': {
          description: 'app details',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Intersect([
                    AppWithLastVersionSchema,
                    Type.Object({ workspace_id: Type.Optional(Type.String()) }),
                  ]),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ custom_path: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apps_u/embed_token_by_custom_path/:custom_path',
    describeRoute({
      summary: 'get app embed token by custom path',
      operationId: 'getAppEmbedTokenByCustomPath',
      tags: ['app'],
      responses: {
        '200': {
          description: 'embed token',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(EmbedTokenResponseSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ custom_path: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          sdk_consent: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
