import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { BaseItemKindSchema, MediaTypeSchema } from '../components'

export const searchHandler = new Hono().get(
  '/Search/Hints',
  sValidator(
    'query',
    z.object({
      startIndex: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      userId: z.uuid().exactOptional(),
      searchTerm: z.string(),
      includeItemTypes: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(BaseItemKindSchema),
        )
        .exactOptional(),
      excludeItemTypes: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(BaseItemKindSchema),
        )
        .exactOptional(),
      mediaTypes: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(MediaTypeSchema),
        )
        .exactOptional(),
      parentId: z.uuid().exactOptional(),
      isMovie: z.stringbool().exactOptional(),
      isSeries: z.stringbool().exactOptional(),
      isNews: z.stringbool().exactOptional(),
      isKids: z.stringbool().exactOptional(),
      isSports: z.stringbool().exactOptional(),
      includePeople: z.stringbool().default(true).exactOptional(),
      includeMedia: z.stringbool().default(true).exactOptional(),
      includeGenres: z.stringbool().default(true).exactOptional(),
      includeStudios: z.stringbool().default(true).exactOptional(),
      includeArtists: z.stringbool().default(true).exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
