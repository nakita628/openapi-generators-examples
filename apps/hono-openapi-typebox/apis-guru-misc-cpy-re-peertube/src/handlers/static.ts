import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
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

export const staticHandler = new Hono()
  .get(
    '/static/streaming-playlists/hls/private/:filename',
    describeRoute({
      responses: {
        '200': { description: 'successful operation' },
        '403': { description: 'invalid auth' },
        '404': { description: 'not found' },
      },
      security: [{ OAuth2: [] }],
      summary: 'Get private HLS video file',
      tags: ['Static Video Files'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ filename: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          videoFileToken: Type.Optional(Type.String()),
          reinjectVideoFileToken: Type.Optional(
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
  .get(
    '/static/streaming-playlists/hls/:filename',
    describeRoute({
      responses: {
        '200': { description: 'successful operation' },
        '403': { description: 'invalid auth' },
        '404': { description: 'not found' },
      },
      security: [{ OAuth2: [] }],
      summary: 'Get public HLS video file',
      tags: ['Static Video Files'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ filename: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/static/webseed/private/:filename',
    describeRoute({
      responses: {
        '200': { description: 'successful operation' },
        '403': { description: 'invalid auth' },
        '404': { description: 'not found' },
      },
      security: [{ OAuth2: [] }],
      summary: 'Get private WebTorrent video file',
      tags: ['Static Video Files'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ filename: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ videoFileToken: Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/static/webseed/:filename',
    describeRoute({
      responses: {
        '200': { description: 'successful operation' },
        '404': { description: 'not found' },
      },
      summary: 'Get public WebTorrent video file',
      tags: ['Static Video Files'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ filename: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
