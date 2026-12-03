import { t, type UnwrapSchema } from 'elysia'
import { TimeBucketsResponseDtoSchema } from '../../components/schemas'

export const TimelineModel = {
  getTimeBucketQuery: t.Object({
    albumId: t.Optional(
      t.String({
        format: 'uuid',
        pattern:
          '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
      }),
    ),
    bbox: t.Optional(t.String({ example: '11.075683,49.416711,11.117589,49.454875' })),
    hasCoordinates: t.Optional(t.Boolean()),
    isFavorite: t.Optional(t.Boolean()),
    isTrashed: t.Optional(t.Boolean()),
    key: t.Optional(t.String()),
    order: t.Optional(
      t.UnionEnum(['asc', 'desc'], { description: 'Asset sort order', default: undefined }),
    ),
    orderBy: t.Optional(
      t.UnionEnum(['takenAt', 'createdAt'], {
        description: 'Asset sorting property',
        default: undefined,
      }),
    ),
    personId: t.Optional(
      t.String({
        format: 'uuid',
        pattern:
          '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
      }),
    ),
    slug: t.Optional(t.String()),
    tagId: t.Optional(
      t.String({
        format: 'uuid',
        pattern:
          '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
      }),
    ),
    timeBucket: t.String({ example: '2024-01-01T00:00:00.000Z' }),
    userId: t.Optional(
      t.String({
        format: 'uuid',
        pattern:
          '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
      }),
    ),
    visibility: t.Optional(
      t.UnionEnum(['archive', 'timeline', 'hidden', 'locked'], {
        description: 'Asset visibility',
        default: undefined,
      }),
    ),
    withCoordinates: t.Optional(t.Boolean()),
    withPartners: t.Optional(t.Boolean()),
    withStacked: t.Optional(t.Boolean()),
  }),
  getTimeBucketsQuery: t.Object({
    albumId: t.Optional(
      t.String({
        format: 'uuid',
        pattern:
          '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
      }),
    ),
    bbox: t.Optional(t.String({ example: '11.075683,49.416711,11.117589,49.454875' })),
    hasCoordinates: t.Optional(t.Boolean()),
    isFavorite: t.Optional(t.Boolean()),
    isTrashed: t.Optional(t.Boolean()),
    key: t.Optional(t.String()),
    order: t.Optional(
      t.UnionEnum(['asc', 'desc'], { description: 'Asset sort order', default: undefined }),
    ),
    orderBy: t.Optional(
      t.UnionEnum(['takenAt', 'createdAt'], {
        description: 'Asset sorting property',
        default: undefined,
      }),
    ),
    personId: t.Optional(
      t.String({
        format: 'uuid',
        pattern:
          '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
      }),
    ),
    slug: t.Optional(t.String()),
    tagId: t.Optional(
      t.String({
        format: 'uuid',
        pattern:
          '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
      }),
    ),
    userId: t.Optional(
      t.String({
        format: 'uuid',
        pattern:
          '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
      }),
    ),
    visibility: t.Optional(
      t.UnionEnum(['archive', 'timeline', 'hidden', 'locked'], {
        description: 'Asset visibility',
        default: undefined,
      }),
    ),
    withCoordinates: t.Optional(t.Boolean()),
    withPartners: t.Optional(t.Boolean()),
    withStacked: t.Optional(t.Boolean()),
  }),
  getTimeBucketsResponse200: t.Array(TimeBucketsResponseDtoSchema),
} as const

export type TimelineModel = {
  [k in keyof typeof TimelineModel]: UnwrapSchema<(typeof TimelineModel)[k]>
}
