import { t, type UnwrapSchema } from 'elysia'
import {
  AssetResponseDtoSchema,
  PersonResponseDtoSchema,
  PlacesResponseDtoSchema,
  SearchExploreResponseDtoSchema,
} from '../../components/schemas'

export const SearchModel = {
  getAssetsByCityResponse200: t.Array(AssetResponseDtoSchema),
  getExploreDataResponse200: t.Array(SearchExploreResponseDtoSchema),
  searchLargeAssetsQuery: t.Object({
    albumIds: t.Optional(
      t.Array(
        t.String({
          format: 'uuid',
          pattern:
            '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
        }),
      ),
    ),
    city: t.Optional(t.Union([t.String(), t.Null()])),
    country: t.Optional(t.Union([t.String(), t.Null()])),
    createdAfter: t.Optional(t.Date({ example: '2024-01-01T00:00:00.000Z' })),
    createdBefore: t.Optional(t.Date({ example: '2024-01-01T00:00:00.000Z' })),
    isEncoded: t.Optional(t.Boolean()),
    isFavorite: t.Optional(t.Boolean()),
    isMotion: t.Optional(t.Boolean()),
    isNotInAlbum: t.Optional(t.Boolean()),
    isOffline: t.Optional(t.Boolean()),
    lensModel: t.Optional(t.Union([t.String(), t.Null()])),
    libraryId: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          pattern:
            '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
        }),
        t.Null(),
      ]),
    ),
    make: t.Optional(t.Union([t.String(), t.Null()])),
    minFileSize: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991 })),
    model: t.Optional(t.Union([t.String(), t.Null()])),
    ocr: t.Optional(t.String()),
    personIds: t.Optional(
      t.Array(
        t.String({
          format: 'uuid',
          pattern:
            '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
        }),
      ),
    ),
    rating: t.Optional(
      t
        .Transform(
          t.Union([t.Literal('null'), t.Union([t.Integer({ minimum: 1, maximum: 5 }), t.Null()])]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    size: t.Optional(t.Integer({ minimum: 1, maximum: 1000, default: 250 })),
    state: t.Optional(t.Union([t.String(), t.Null()])),
    tagIds: t.Optional(
      t.Union([
        t.Array(
          t.String({
            format: 'uuid',
            pattern:
              '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
          }),
        ),
        t.Null(),
      ]),
    ),
    takenAfter: t.Optional(t.Date({ example: '2024-01-01T00:00:00.000Z' })),
    takenBefore: t.Optional(t.Date({ example: '2024-01-01T00:00:00.000Z' })),
    trashedAfter: t.Optional(t.Date({ example: '2024-01-01T00:00:00.000Z' })),
    trashedBefore: t.Optional(t.Date({ example: '2024-01-01T00:00:00.000Z' })),
    type: t.Optional(
      t.UnionEnum(['IMAGE', 'VIDEO', 'AUDIO', 'OTHER'], {
        description: 'Asset type',
        default: undefined,
      }),
    ),
    updatedAfter: t.Optional(t.Date({ example: '2024-01-01T00:00:00.000Z' })),
    updatedBefore: t.Optional(t.Date({ example: '2024-01-01T00:00:00.000Z' })),
    visibility: t.Optional(
      t.UnionEnum(['archive', 'timeline', 'hidden', 'locked'], {
        description: 'Asset visibility',
        default: undefined,
      }),
    ),
    withDeleted: t.Optional(t.Boolean()),
    withExif: t.Optional(t.Boolean()),
  }),
  searchLargeAssetsResponse200: t.Array(AssetResponseDtoSchema),
  searchAssetsQuery: t.Object({ key: t.Optional(t.String()), slug: t.Optional(t.String()) }),
  searchPersonQuery: t.Object({ name: t.String(), withHidden: t.Optional(t.Boolean()) }),
  searchPersonResponse200: t.Array(PersonResponseDtoSchema),
  searchPlacesQuery: t.Object({ name: t.String() }),
  searchPlacesResponse200: t.Array(PlacesResponseDtoSchema),
  searchRandomResponse200: t.Array(AssetResponseDtoSchema),
  getSearchSuggestionsQuery: t.Object({
    country: t.Optional(t.String()),
    includeNull: t.Optional(t.Boolean()),
    lensModel: t.Optional(t.String()),
    make: t.Optional(t.String()),
    model: t.Optional(t.String()),
    state: t.Optional(t.String()),
    type: t.UnionEnum(
      ['country', 'state', 'city', 'camera-make', 'camera-model', 'camera-lens-model'],
      { description: 'Suggestion type', default: undefined },
    ),
  }),
  getSearchSuggestionsResponse200: t.Array(t.String()),
} as const

export type SearchModel = { [k in keyof typeof SearchModel]: UnwrapSchema<(typeof SearchModel)[k]> }
