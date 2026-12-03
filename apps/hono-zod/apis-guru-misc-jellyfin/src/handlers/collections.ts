import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const collectionsHandler = new Hono()
  .post(
    '/Collections',
    sValidator(
      'query',
      z.object({
        name: z
          .string()
          .nullable()
          .meta({ description: 'The name of the collection.' })
          .exactOptional(),
        ids: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string()),
              )
              .nullable()
              .meta({ description: 'Item Ids to add to the collection.' }),
          )
          .exactOptional(),
        parentId: z
          .uuid()
          .nullable()
          .meta({ description: 'Optional. Create the collection within a specific folder.' })
          .exactOptional(),
        isLocked: z
          .stringbool()
          .default(false)
          .meta({ description: 'Whether or not to lock the new collection.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Collections/:collectionId/Items',
    sValidator(
      'param',
      z.object({ collectionId: z.uuid().meta({ description: 'The collection id.' }) }),
    ),
    sValidator(
      'query',
      z.object({
        ids: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.uuid()),
          )
          .meta({ description: 'Item ids, comma delimited.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Collections/:collectionId/Items',
    sValidator(
      'param',
      z.object({ collectionId: z.uuid().meta({ description: 'The collection id.' }) }),
    ),
    sValidator(
      'query',
      z.object({
        ids: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.uuid()),
          )
          .meta({ description: 'Item ids, comma delimited.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
