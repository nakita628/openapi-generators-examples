import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const InputImageSchema = v.partial(
  v.strictObject({
    base64: v.nullable(v.string()),
    id_pic: v.nullable(v.string()),
    svg_anim: v.nullable(v.string()),
    url_source: v.nullable(v.string()),
  }),
)

export type InputImage = v.InferOutput<typeof InputImageSchema>

export const SearchItemSchema = v.partial(
  v.strictObject({
    base64: v.nullable(v.string()),
    group: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    guid: v.nullable(v.string()),
    index: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    indexDB: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    score: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    url: v.nullable(v.string()),
  }),
)

export type SearchItem = v.InferOutput<typeof SearchItemSchema>

export const SearchResultsSchema = v.partial(
  v.strictObject({
    demo: v.nullable(v.boolean()),
    face_per_sec: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
      v.metadata({ readOnly: true }),
    ),
    freeRam: v.nullable(v.number()),
    images_in_bundle: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    items: v.nullable(v.array(SearchItemSchema)),
    max_score: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.metadata({ readOnly: true }),
    ),
    performance: v.pipe(v.nullable(v.string()), v.metadata({ readOnly: true })),
    searchedFaces: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    tookSeconds: v.nullable(v.number()),
    tookSecondsDownload: v.nullable(v.number()),
    tookSecondsQueue: v.nullable(v.number()),
  }),
)

export type SearchResults = v.InferOutput<typeof SearchResultsSchema>

export const BrowserJsonResponseSchema = v.partial(
  v.strictObject({
    code: v.nullable(v.string()),
    error: v.nullable(v.string()),
    id_search: v.nullable(v.string()),
    input: v.nullable(v.array(InputImageSchema)),
    message: v.nullable(v.string()),
    output: SearchResultsSchema,
    progress: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
  }),
)

export type BrowserJsonResponse = v.InferOutput<typeof BrowserJsonResponseSchema>

export const InfoResponseSchema = v.partial(
  v.strictObject({
    faces: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
      v.metadata({ examples: [212417831] }),
    ),
    has_credits_to_search: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
    is_online: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
    remaining_credits: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.metadata({ examples: [12987] }),
    ),
  }),
)

export type InfoResponse = v.InferOutput<typeof InfoResponseSchema>

export const SearchDataSchema = v.partial(
  v.strictObject({
    demo: v.pipe(
      v.nullable(v.boolean()),
      v.description('true = searches only the first 100,000 faces, good for testing/debugging'),
      v.metadata({ examples: [false] }),
    ),
    id_captcha: v.pipe(
      v.nullable(v.string()),
      v.description('captcha is not used'),
      v.metadata({ examples: [null] }),
    ),
    id_search: v.pipe(
      v.nullable(v.string()),
      v.description(''),
      v.metadata({ examples: ['3vdi8t-s_8DAAA7D5E784616'] }),
    ),
    status_only: v.pipe(
      v.nullable(v.boolean()),
      v.description("true = don't submit a new search"),
      v.metadata({ examples: [false] }),
    ),
    with_progress: v.pipe(
      v.nullable(v.boolean()),
      v.description(
        'true = return imediately with a progress. False waits until search is finished.',
      ),
    ),
  }),
)

export type SearchData = v.InferOutput<typeof SearchDataSchema>

export const BearerSecurityScheme = {
  description: 'Put **_ONLY_** your JWT Bearer token on textbox below!',
  in: 'header',
  name: 'Authorization',
  type: 'apiKey',
}

export const postApiDeletePicHandler = defineHandler({
  query: v.partial(v.object({ id_search: v.string(), id_pic: v.string() })),
  response: BrowserJsonResponseSchema,
})

export const postApiInfoHandler = defineHandler({ response: InfoResponseSchema })

export const postApiSearchHandler = defineHandler({
  json: SearchDataSchema,
  response: BrowserJsonResponseSchema,
})

export const postApiUploadPicHandler = defineHandler({
  form: v.partial(
    v.object({
      id_search: v.string(),
      images: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.file()),
      ),
    }),
  ),
  response: BrowserJsonResponseSchema,
})
