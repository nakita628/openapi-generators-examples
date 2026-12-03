import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const InputImageSchema = z.strictObject({
  base64: z.string().nullable().exactOptional(),
  id_pic: z.string().nullable().exactOptional(),
  svg_anim: z.string().nullable().exactOptional(),
  url_source: z.string().nullable().exactOptional(),
})

export type InputImage = z.infer<typeof InputImageSchema>

export const SearchItemSchema = z.strictObject({
  base64: z.string().nullable().exactOptional(),
  group: z.int32().exactOptional(),
  guid: z.string().nullable().exactOptional(),
  index: z.int32().exactOptional(),
  indexDB: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  score: z.int32().exactOptional(),
  url: z.string().nullable().exactOptional(),
})

export type SearchItem = z.infer<typeof SearchItemSchema>

export const SearchResultsSchema = z.strictObject({
  demo: z.boolean().nullable().exactOptional(),
  face_per_sec: z.int32().nullable().meta({ readOnly: true }).exactOptional(),
  freeRam: z.number().nullable().exactOptional(),
  images_in_bundle: z.int32().exactOptional(),
  items: z.array(SearchItemSchema).nullable().exactOptional(),
  max_score: z.int32().meta({ readOnly: true }).exactOptional(),
  performance: z.string().nullable().meta({ readOnly: true }).exactOptional(),
  searchedFaces: z.int32().nullable().exactOptional(),
  tookSeconds: z.number().nullable().exactOptional(),
  tookSecondsDownload: z.number().nullable().exactOptional(),
  tookSecondsQueue: z.number().nullable().exactOptional(),
})

export type SearchResults = z.infer<typeof SearchResultsSchema>

export const BrowserJsonResponseSchema = z.strictObject({
  code: z.string().nullable().exactOptional(),
  error: z.string().nullable().exactOptional(),
  id_search: z.string().nullable().exactOptional(),
  input: z.array(InputImageSchema).nullable().exactOptional(),
  message: z.string().nullable().exactOptional(),
  output: SearchResultsSchema.exactOptional(),
  progress: z.int32().nullable().exactOptional(),
})

export type BrowserJsonResponse = z.infer<typeof BrowserJsonResponseSchema>

export const InfoResponseSchema = z.strictObject({
  faces: z
    .int32()
    .nullable()
    .meta({ examples: [212417831] })
    .exactOptional(),
  has_credits_to_search: z
    .boolean()
    .meta({ examples: [true] })
    .exactOptional(),
  is_online: z
    .boolean()
    .meta({ examples: [true] })
    .exactOptional(),
  remaining_credits: z
    .int32()
    .meta({ examples: [12987] })
    .exactOptional(),
})

export type InfoResponse = z.infer<typeof InfoResponseSchema>

export const SearchDataSchema = z.strictObject({
  demo: z
    .boolean()
    .nullable()
    .meta({
      description: 'true = searches only the first 100,000 faces, good for testing/debugging',
      examples: [false],
    })
    .exactOptional(),
  id_captcha: z
    .string()
    .nullable()
    .meta({ description: 'captcha is not used', examples: [null] })
    .exactOptional(),
  id_search: z
    .string()
    .nullable()
    .meta({ description: '', examples: ['3vdi8t-s_8DAAA7D5E784616'] })
    .exactOptional(),
  status_only: z
    .boolean()
    .nullable()
    .meta({ description: "true = don't submit a new search", examples: [false] })
    .exactOptional(),
  with_progress: z
    .boolean()
    .nullable()
    .meta({
      description:
        'true = return imediately with a progress. False waits until search is finished.',
    })
    .exactOptional(),
})

export type SearchData = z.infer<typeof SearchDataSchema>

export const BearerSecurityScheme = {
  description: 'Put **_ONLY_** your JWT Bearer token on textbox below!',
  in: 'header',
  name: 'Authorization',
  type: 'apiKey',
}

export const postApiDeletePicHandler = defineHandler({
  query: z.object({ id_search: z.string().exactOptional(), id_pic: z.string().exactOptional() }),
  response: BrowserJsonResponseSchema,
})

export const postApiInfoHandler = defineHandler({ response: InfoResponseSchema })

export const postApiSearchHandler = defineHandler({
  json: SearchDataSchema,
  response: BrowserJsonResponseSchema,
})

export const postApiUploadPicHandler = defineHandler({
  form: z.object({
    id_search: z.string().exactOptional(),
    images: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.file()),
      )
      .exactOptional(),
  }),
  response: BrowserJsonResponseSchema,
})
