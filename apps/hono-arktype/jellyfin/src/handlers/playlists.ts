import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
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
    sValidator('param', type({ itemId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'userId?': 'string.uuid',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'fields?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(ItemFieldsSchema).array(),
        ),
        'enableImages?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'enableUserData?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'imageTypeLimit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'enableImageTypes?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(ImageTypeSchema).array(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Playlists',
    sValidator(
      'query',
      type({
        'name?': 'string',
        'ids?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string.uuid[]'),
        'userId?': 'string.uuid',
        'mediaType?': MediaTypeSchema,
      }),
    ),
    sValidator('json', CreatePlaylistDtoSchema.describe('Create new playlist dto.')),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Playlists/:playlistId',
    sValidator('param', type({ playlistId: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Playlists/:playlistId',
    sValidator('param', type({ playlistId: 'string.uuid' })),
    sValidator(
      'json',
      UpdatePlaylistDtoSchema.describe(
        'Update existing playlist dto. Fields set to `null` will not be updated and keep their current values.',
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Playlists/:playlistId/Items',
    sValidator('param', type({ playlistId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'userId?': 'string.uuid',
        'startIndex?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'fields?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(ItemFieldsSchema).array(),
        ),
        'enableImages?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'enableUserData?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'imageTypeLimit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'enableImageTypes?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(ImageTypeSchema).array(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Playlists/:playlistId/Items',
    sValidator('param', type({ playlistId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'ids?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string.uuid[]'),
        'position?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'userId?': 'string.uuid',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Playlists/:playlistId/Items',
    sValidator('param', type({ playlistId: 'string' })),
    sValidator(
      'query',
      type({
        'entryIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Playlists/:playlistId/Items/:itemId/Move/:newIndex',
    sValidator(
      'param',
      type({
        playlistId: 'string',
        itemId: 'string',
        newIndex: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Playlists/:playlistId/Users',
    sValidator('param', type({ playlistId: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Playlists/:playlistId/Users/:userId',
    sValidator('param', type({ playlistId: 'string.uuid', userId: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Playlists/:playlistId/Users/:userId',
    sValidator('param', type({ playlistId: 'string.uuid', userId: 'string.uuid' })),
    sValidator(
      'json',
      UpdatePlaylistUserDtoSchema.describe(
        'Update existing playlist user dto. Fields set to `null` will not be updated and keep their current values.',
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Playlists/:playlistId/Users/:userId',
    sValidator('param', type({ playlistId: 'string.uuid', userId: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
