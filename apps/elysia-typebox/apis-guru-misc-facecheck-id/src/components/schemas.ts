import { t } from 'elysia'

export const InputImageSchema = t.Object(
  {
    base64: t.Optional(t.Union([t.String(), t.Null()])),
    id_pic: t.Optional(t.Union([t.String(), t.Null()])),
    svg_anim: t.Optional(t.Union([t.String(), t.Null()])),
    url_source: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const SearchItemSchema = t.Object(
  {
    base64: t.Optional(t.Union([t.String(), t.Null()])),
    group: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    guid: t.Optional(t.Union([t.String(), t.Null()])),
    index: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    indexDB: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    score: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    url: t.Optional(t.Union([t.String(), t.Null()])),
  },
  { additionalProperties: false },
)

export const SearchResultsSchema = t.Object(
  {
    demo: t.Optional(t.Union([t.Boolean(), t.Null()])),
    face_per_sec: t.ReadonlyOptional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, readOnly: true }),
        t.Null(),
      ]),
    ),
    freeRam: t.Optional(t.Union([t.Number({ format: 'double' }), t.Null()])),
    images_in_bundle: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    items: t.Optional(t.Union([t.Array(SearchItemSchema), t.Null()])),
    max_score: t.ReadonlyOptional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, readOnly: true }),
    ),
    performance: t.ReadonlyOptional(t.Union([t.String({ readOnly: true }), t.Null()])),
    searchedFaces: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
    tookSeconds: t.Optional(t.Union([t.Number({ format: 'double' }), t.Null()])),
    tookSecondsDownload: t.Optional(t.Union([t.Number({ format: 'double' }), t.Null()])),
    tookSecondsQueue: t.Optional(t.Union([t.Number({ format: 'double' }), t.Null()])),
  },
  { additionalProperties: false },
)

export const BrowserJsonResponseSchema = t.Object(
  {
    code: t.Optional(t.Union([t.String(), t.Null()])),
    error: t.Optional(t.Union([t.String(), t.Null()])),
    id_search: t.Optional(t.Union([t.String(), t.Null()])),
    input: t.Optional(t.Union([t.Array(InputImageSchema), t.Null()])),
    message: t.Optional(t.Union([t.String(), t.Null()])),
    output: t.Optional(SearchResultsSchema),
    progress: t.Optional(
      t.Union([
        t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false },
)

export const InfoResponseSchema = t.Object(
  {
    faces: t.Optional(
      t.Union([
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          example: 212417831,
        }),
        t.Null(),
      ]),
    ),
    has_credits_to_search: t.Optional(t.Boolean({ example: true })),
    is_online: t.Optional(t.Boolean({ example: true })),
    remaining_credits: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 12987 }),
    ),
  },
  { additionalProperties: false },
)

export const SearchDataSchema = t.Object(
  {
    demo: t.Optional(
      t.Union([
        t.Boolean({
          example: false,
          description: 'true = searches only the first 100,000 faces, good for testing/debugging',
        }),
        t.Null(),
      ]),
    ),
    id_captcha: t.Optional(
      t.Union([t.String({ example: null, description: 'captcha is not used' }), t.Null()]),
    ),
    id_search: t.Optional(
      t.Union([t.String({ example: '3vdi8t-s_8DAAA7D5E784616', description: '' }), t.Null()]),
    ),
    status_only: t.Optional(
      t.Union([
        t.Boolean({ example: false, description: "true = don't submit a new search" }),
        t.Null(),
      ]),
    ),
    with_progress: t.Optional(
      t.Union([
        t.Boolean({
          description:
            'true = return imediately with a progress. False waits until search is finished.',
        }),
        t.Null(),
      ]),
    ),
  },
  { additionalProperties: false },
)
