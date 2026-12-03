import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const InputImageSchema = type({
  'base64?': 'string | null',
  'id_pic?': 'string | null',
  'svg_anim?': 'string | null',
  'url_source?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'InputImage' })

export type InputImage = typeof InputImageSchema.infer

export const SearchItemSchema = type({
  'base64?': 'string | null',
  'group?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'guid?': 'string | null',
  'index?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'indexDB?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'score?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'url?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'SearchItem' })

export type SearchItem = typeof SearchItemSchema.infer

export const SearchResultsSchema = type({
  'demo?': 'boolean | null',
  'face_per_sec?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'freeRam?': 'number | null',
  'images_in_bundle?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'items?': type(type(SearchItemSchema).array()).or('null'),
  'max_score?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'performance?': 'string | null',
  'searchedFaces?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'tookSeconds?': 'number | null',
  'tookSecondsDownload?': 'number | null',
  'tookSecondsQueue?': 'number | null',
  '+': 'reject',
}).configure({ ref: 'Search_Results' })

export type SearchResults = typeof SearchResultsSchema.infer

export const BrowserJsonResponseSchema = type({
  'code?': 'string | null',
  'error?': 'string | null',
  'id_search?': 'string | null',
  'input?': type(type(InputImageSchema).array()).or('null'),
  'message?': 'string | null',
  'output?': SearchResultsSchema,
  'progress?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  '+': 'reject',
}).configure({ ref: 'BrowserJsonResponse' })

export type BrowserJsonResponse = typeof BrowserJsonResponseSchema.infer

export const InfoResponseSchema = type({
  'faces?': 'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  'has_credits_to_search?': 'boolean',
  'is_online?': 'boolean',
  'remaining_credits?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
}).configure({ ref: 'InfoResponse' })

export type InfoResponse = typeof InfoResponseSchema.infer

export const SearchDataSchema = type({
  'demo?': type('boolean | null').describe(
    'true = searches only the first 100,000 faces, good for testing/debugging',
  ),
  'id_captcha?': type('string | null').describe('captcha is not used'),
  'id_search?': type('string | null').describe(''),
  'status_only?': type('boolean | null').describe("true = don't submit a new search"),
  'with_progress?': type('boolean | null').describe(
    'true = return imediately with a progress. False waits until search is finished.',
  ),
  '+': 'reject',
}).configure({ ref: 'SearchData' })

export type SearchData = typeof SearchDataSchema.infer

export const BearerSecurityScheme = {
  description: 'Put **_ONLY_** your JWT Bearer token on textbox below!',
  in: 'header',
  name: 'Authorization',
  type: 'apiKey',
}
