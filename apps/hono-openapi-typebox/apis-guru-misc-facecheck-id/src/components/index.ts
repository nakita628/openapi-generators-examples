import { Type, type Static } from 'typebox'

export const InputImageSchema = Type.Object(
  {
    base64: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    id_pic: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    svg_anim: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    url_source: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'InputImage', additionalProperties: false },
)

export type InputImage = Static<typeof InputImageSchema>

export const SearchItemSchema = Type.Object(
  {
    base64: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    group: Type.Optional(Type.Integer()),
    guid: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    index: Type.Optional(Type.Integer()),
    indexDB: Type.Optional(Type.Integer()),
    score: Type.Optional(Type.Integer()),
    url: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'SearchItem', additionalProperties: false },
)

export type SearchItem = Static<typeof SearchItemSchema>

export const SearchResultsSchema = Type.Object(
  {
    demo: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    face_per_sec: Type.Optional(Type.Union([Type.Integer({ readOnly: true }), Type.Null()])),
    freeRam: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    images_in_bundle: Type.Optional(Type.Integer()),
    items: Type.Optional(Type.Union([Type.Array(SearchItemSchema), Type.Null()])),
    max_score: Type.Optional(Type.Integer({ readOnly: true })),
    performance: Type.Optional(Type.Union([Type.String({ readOnly: true }), Type.Null()])),
    searchedFaces: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    tookSeconds: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    tookSecondsDownload: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    tookSecondsQueue: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
  },
  { ref: 'Search_Results', additionalProperties: false },
)

export type SearchResults = Static<typeof SearchResultsSchema>

export const BrowserJsonResponseSchema = Type.Object(
  {
    code: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    error: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    id_search: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    input: Type.Optional(Type.Union([Type.Array(InputImageSchema), Type.Null()])),
    message: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    output: Type.Optional(SearchResultsSchema),
    progress: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
  },
  { ref: 'BrowserJsonResponse', additionalProperties: false },
)

export type BrowserJsonResponse = Static<typeof BrowserJsonResponseSchema>

export const InfoResponseSchema = Type.Object(
  {
    faces: Type.Optional(Type.Union([Type.Integer({ examples: [212417831] }), Type.Null()])),
    has_credits_to_search: Type.Optional(Type.Boolean({ examples: [true] })),
    is_online: Type.Optional(Type.Boolean({ examples: [true] })),
    remaining_credits: Type.Optional(Type.Integer({ examples: [12987] })),
  },
  { ref: 'InfoResponse', additionalProperties: false },
)

export type InfoResponse = Static<typeof InfoResponseSchema>

export const SearchDataSchema = Type.Object(
  {
    demo: Type.Optional(
      Type.Union([
        Type.Boolean({
          description: 'true = searches only the first 100,000 faces, good for testing/debugging',
          examples: [false],
        }),
        Type.Null(),
      ]),
    ),
    id_captcha: Type.Optional(
      Type.Union([
        Type.String({ description: 'captcha is not used', examples: [null] }),
        Type.Null(),
      ]),
    ),
    id_search: Type.Optional(
      Type.Union([
        Type.String({ description: '', examples: ['3vdi8t-s_8DAAA7D5E784616'] }),
        Type.Null(),
      ]),
    ),
    status_only: Type.Optional(
      Type.Union([
        Type.Boolean({ description: "true = don't submit a new search", examples: [false] }),
        Type.Null(),
      ]),
    ),
    with_progress: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'true = return imediately with a progress. False waits until search is finished.',
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'SearchData', additionalProperties: false },
)

export type SearchData = Static<typeof SearchDataSchema>

export const BearerSecurityScheme = {
  description: 'Put **_ONLY_** your JWT Bearer token on textbox below!',
  in: 'header',
  name: 'Authorization',
  type: 'apiKey',
}
