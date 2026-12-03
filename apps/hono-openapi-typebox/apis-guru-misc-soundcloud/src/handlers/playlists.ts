import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  CreateUpdatePlaylistRequestSchema,
  BadRequestResponse,
  LegacyPlaylistResponse,
  MetaUsersResponse,
  NotFoundResponse,
  PlaylistResponse,
  PlaylistsResponse,
  TracksResponse,
  UnauthorizedResponse,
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

export const playlistsHandler = new Hono()
  .get(
    '/playlists',
    describeRoute({
      responses: {
        '200': PlaylistsResponse,
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
      },
      security: [{ AuthHeader: [], ClientId: [] }],
      summary: 'Performs a playlist search based on a query',
      tags: ['search'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          q: Type.String(),
          access: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('playable'),
                Type.Literal('preview'),
                Type.Literal('blocked'),
              ]),
            ),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 200,
                () => 'must be <= 200',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          linked_partitioning: Type.Optional(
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
  .post(
    '/playlists',
    describeRoute({
      responses: {
        '201': LegacyPlaylistResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
      },
      security: [{ AuthHeader: [] }],
      summary: 'Creates a playlist.',
      tags: ['playlists'],
    }),
    validator('json', toStandardSchemaV1(CreateUpdatePlaylistRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/playlists/:playlist_id',
    describeRoute({
      responses: {
        '200': PlaylistResponse,
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
      },
      security: [{ AuthHeader: [], ClientId: [] }],
      summary: 'Returns a playlist.',
      tags: ['playlists'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          playlist_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          secret_token: Type.Optional(Type.String()),
          access: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('playable'),
                Type.Literal('preview'),
                Type.Literal('blocked'),
              ]),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/playlists/:playlist_id',
    describeRoute({
      responses: {
        '200': LegacyPlaylistResponse,
        '401': UnauthorizedResponse,
        '404': NotFoundResponse,
      },
      security: [{ AuthHeader: [] }],
      summary: 'Updates a playlist.',
      tags: ['playlists'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          playlist_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(CreateUpdatePlaylistRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/playlists/:playlist_id',
    describeRoute({
      responses: { '200': { description: 'Success' }, '404': NotFoundResponse },
      security: [{ AuthHeader: [], ClientId: [] }],
      summary: 'Deletes a playlist.',
      tags: ['playlists'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          playlist_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/playlists/:playlist_id/reposters',
    describeRoute({
      responses: { '200': MetaUsersResponse, '401': UnauthorizedResponse, '404': NotFoundResponse },
      security: [{ ClientId: [] }],
      summary: "Returns a collection of playlist's reposters.",
      tags: ['playlists'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          playlist_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 200,
                () => 'must be <= 200',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/playlists/:playlist_id/tracks',
    describeRoute({
      responses: { '200': TracksResponse, '400': BadRequestResponse, '401': UnauthorizedResponse },
      security: [{ AuthHeader: [], ClientId: [] }],
      summary: 'Returns tracks under a playlist.',
      tags: ['playlists'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          playlist_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          secret_token: Type.Optional(Type.String()),
          access: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('playable'),
                Type.Literal('preview'),
                Type.Literal('blocked'),
              ]),
            ),
          ),
          linked_partitioning: Type.Optional(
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
