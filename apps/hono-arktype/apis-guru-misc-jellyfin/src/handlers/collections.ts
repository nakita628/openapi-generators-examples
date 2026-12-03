import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const collectionsHandler = new Hono()
  .post(
    '/Collections',
    sValidator(
      'query',
      type({
        'name?': type('string | null').describe('The name of the collection.'),
        'ids?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('string[]'),
          )
            .or('null')
            .describe('Item Ids to add to the collection.'),
        ),
        'parentId?': type('string.uuid | null').describe(
          'Optional. Create the collection within a specific folder.',
        ),
        'isLocked?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Whether or not to lock the new collection.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Collections/:collectionId/Items',
    sValidator('param', type({ collectionId: type('string.uuid').describe('The collection id.') })),
    sValidator(
      'query',
      type({
        ids: type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string.uuid[]')
          .describe('Item ids, comma delimited.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Collections/:collectionId/Items',
    sValidator('param', type({ collectionId: type('string.uuid').describe('The collection id.') })),
    sValidator(
      'query',
      type({
        ids: type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string.uuid[]')
          .describe('Item ids, comma delimited.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
