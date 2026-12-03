import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  CreatePlaylistDtoSchema,
  ImageTypeSchema,
  ItemFieldsSchema,
  MediaTypeSchema,
  UpdatePlaylistDtoSchema,
  UpdatePlaylistUserDtoSchema,
} from '../components'

export const playlistsHandler = new Hono()
  .get(
    '/Playlists/:itemId/InstantMix',
    tbValidator('param', Type.Object({ itemId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        userId: Type.Optional(Type.String({ format: 'uuid' })),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        fields: Type.Optional(Type.Array(ItemFieldsSchema)),
        enableImages: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        enableUserData: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        imageTypeLimit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        enableImageTypes: Type.Optional(Type.Array(ImageTypeSchema)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Playlists',
    tbValidator(
      'query',
      Type.Object({
        name: Type.Optional(Type.String()),
        ids: Type.Optional(Type.Array(Type.String({ format: 'uuid' }))),
        userId: Type.Optional(Type.String({ format: 'uuid' })),
        mediaType: Type.Optional(MediaTypeSchema),
      }),
    ),
    tbValidator('json', CreatePlaylistDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Playlists/:playlistId',
    tbValidator('param', Type.Object({ playlistId: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Playlists/:playlistId',
    tbValidator('param', Type.Object({ playlistId: Type.String({ format: 'uuid' }) })),
    tbValidator('json', UpdatePlaylistDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Playlists/:playlistId/Items',
    tbValidator('param', Type.Object({ playlistId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        userId: Type.Optional(Type.String({ format: 'uuid' })),
        startIndex: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        fields: Type.Optional(Type.Array(ItemFieldsSchema)),
        enableImages: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        enableUserData: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        imageTypeLimit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        enableImageTypes: Type.Optional(Type.Array(ImageTypeSchema)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Playlists/:playlistId/Items',
    tbValidator('param', Type.Object({ playlistId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        ids: Type.Optional(Type.Array(Type.String({ format: 'uuid' }))),
        position: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        userId: Type.Optional(Type.String({ format: 'uuid' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Playlists/:playlistId/Items',
    tbValidator('param', Type.Object({ playlistId: Type.String() })),
    tbValidator('query', Type.Object({ entryIds: Type.Optional(Type.Array(Type.String())) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Playlists/:playlistId/Items/:itemId/Move/:newIndex',
    tbValidator(
      'param',
      Type.Object({
        playlistId: Type.String(),
        itemId: Type.String(),
        newIndex: Codec(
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Playlists/:playlistId/Users',
    tbValidator('param', Type.Object({ playlistId: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Playlists/:playlistId/Users/:userId',
    tbValidator(
      'param',
      Type.Object({
        playlistId: Type.String({ format: 'uuid' }),
        userId: Type.String({ format: 'uuid' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Playlists/:playlistId/Users/:userId',
    tbValidator(
      'param',
      Type.Object({
        playlistId: Type.String({ format: 'uuid' }),
        userId: Type.String({ format: 'uuid' }),
      }),
    ),
    tbValidator('json', UpdatePlaylistUserDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Playlists/:playlistId/Users/:userId',
    tbValidator(
      'param',
      Type.Object({
        playlistId: Type.String({ format: 'uuid' }),
        userId: Type.String({ format: 'uuid' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
