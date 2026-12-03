import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  BaseItemKindSchema,
  ImageTypeSchema,
  ItemFieldsSchema,
  MediaTypeSchema,
  UpdateUserItemDataDtoSchema,
} from '../components'

export const userItemsHandler = new Hono()
  .get(
    '/UserItems/:itemId/UserData',
    sValidator('param', type({ itemId: 'string.uuid' })),
    sValidator('query', type({ 'userId?': 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/UserItems/:itemId/UserData',
    sValidator('param', type({ itemId: 'string.uuid' })),
    sValidator('query', type({ 'userId?': 'string.uuid' })),
    sValidator(
      'json',
      UpdateUserItemDataDtoSchema.describe(
        'This is used by the api to get information about a item user data.',
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/UserItems/Resume',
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
        'searchTerm?': 'string',
        'parentId?': 'string.uuid',
        'fields?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(ItemFieldsSchema).array(),
        ),
        'mediaTypes?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(MediaTypeSchema).array(),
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
        'excludeItemTypes?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(BaseItemKindSchema).array(),
        ),
        'includeItemTypes?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(BaseItemKindSchema).array(),
        ),
        'enableTotalRecordCount?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'enableImages?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'excludeActiveSessions?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/UserItems/:itemId/Rating',
    sValidator('param', type({ itemId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'userId?': 'string.uuid',
        'likes?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/UserItems/:itemId/Rating',
    sValidator('param', type({ itemId: 'string.uuid' })),
    sValidator('query', type({ 'userId?': 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
