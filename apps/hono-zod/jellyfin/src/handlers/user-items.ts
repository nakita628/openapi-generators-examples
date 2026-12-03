import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
    sValidator('param', z.object({ itemId: z.uuid() })),
    sValidator('query', z.object({ userId: z.uuid().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/UserItems/:itemId/UserData',
    sValidator('param', z.object({ itemId: z.uuid() })),
    sValidator('query', z.object({ userId: z.uuid().exactOptional() })),
    sValidator(
      'json',
      UpdateUserItemDataDtoSchema.meta({
        description: 'This is used by the api to get information about a item user data.',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/UserItems/Resume',
    sValidator(
      'query',
      z.object({
        userId: z.uuid().exactOptional(),
        startIndex: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        searchTerm: z.string().exactOptional(),
        parentId: z.uuid().exactOptional(),
        fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ItemFieldsSchema),
          )
          .exactOptional(),
        mediaTypes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(MediaTypeSchema),
          )
          .exactOptional(),
        enableUserData: z.stringbool().exactOptional(),
        imageTypeLimit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        enableImageTypes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ImageTypeSchema),
          )
          .exactOptional(),
        excludeItemTypes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(BaseItemKindSchema),
          )
          .exactOptional(),
        includeItemTypes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(BaseItemKindSchema),
          )
          .exactOptional(),
        enableTotalRecordCount: z.stringbool().default(true).exactOptional(),
        enableImages: z.stringbool().default(true).exactOptional(),
        excludeActiveSessions: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/UserItems/:itemId/Rating',
    sValidator('param', z.object({ itemId: z.uuid() })),
    sValidator(
      'query',
      z.object({ userId: z.uuid().exactOptional(), likes: z.stringbool().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/UserItems/:itemId/Rating',
    sValidator('param', z.object({ itemId: z.uuid() })),
    sValidator('query', z.object({ userId: z.uuid().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
