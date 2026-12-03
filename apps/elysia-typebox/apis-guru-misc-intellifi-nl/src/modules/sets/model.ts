import { t, type UnwrapSchema } from 'elysia'
import { ItemListSchema, ResponseEnvelopeSchema, SpotListSchema } from '../../components/schemas'

export const SetsModel = {
  getItemListsQuery: t.Object({
    after: t.Optional(t.Date()),
    after_id: t.Optional(t.String()),
    before: t.Optional(t.String()),
    before_id: t.Optional(t.String()),
    from: t.Optional(t.String()),
    from_id: t.Optional(t.String()),
    id_only: t.Optional(t.Boolean({ default: false })),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991, default: 100 })),
    populate: t.Optional(t.String()),
    results_only: t.Optional(t.Boolean({ default: false })),
    select: t.Optional(t.String()),
    sort: t.Optional(t.String({ default: '-id' })),
    until: t.Optional(t.String()),
    until_id: t.Optional(t.String()),
    timeout_s: t.Optional(t.Number()),
    id: t.ReadonlyOptional(
      t.String({
        example: '5b7d6cbd7503c445552a1664',
        description: 'Unique identifier for resource.',
        readOnly: true,
      }),
    ),
    time_created: t.ReadonlyOptional(
      t.String({
        example: '2018-08-30T09:51:59.737Z',
        description:
          '[ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) formatted string for when this resource was created.',
        readOnly: true,
      }),
    ),
    time_updated: t.ReadonlyOptional(
      t.String({
        example: '2018-08-30T09:51:59.737Z',
        description:
          '[ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) formatted string for when this resource was updated.',
        readOnly: true,
      }),
    ),
    label: t.Optional(
      t.String({
        example: 'Foo Bar',
        description:
          'A name or a label for this resource. This is used in the user interface, may be empty.',
      }),
    ),
    metadata: t.Optional(t.String()),
    text: t.Optional(t.String()),
    total: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    sha1: t.Optional(t.String()),
  }),
  getItemListsResponse200: t.Intersect([
    ResponseEnvelopeSchema,
    t.Object({ results: t.Optional(t.Array(ItemListSchema)) }),
  ]),
  getItemListByIdParams: t.Object({ id: t.String() }),
  updateItemListParams: t.Object({ id: t.String() }),
  deleteItemSetParams: t.Object({ id: t.String() }),
  getItemListIdsByIdParams: t.Object({ id: t.String() }),
  addItemIdsListParams: t.Object({ id: t.String() }),
  deleteItemIdFromItemListParams: t.Object({ id: t.String(), itemId: t.String() }),
  getSpotListsQuery: t.Object({
    after: t.Optional(t.Date()),
    after_id: t.Optional(t.String()),
    before: t.Optional(t.String()),
    before_id: t.Optional(t.String()),
    from: t.Optional(t.String()),
    from_id: t.Optional(t.String()),
    id_only: t.Optional(t.Boolean({ default: false })),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991, default: 100 })),
    populate: t.Optional(t.String()),
    results_only: t.Optional(t.Boolean({ default: false })),
    select: t.Optional(t.String()),
    sort: t.Optional(t.String({ default: '-id' })),
    until: t.Optional(t.String()),
    until_id: t.Optional(t.String()),
    timeout_s: t.Optional(t.Number()),
    id: t.ReadonlyOptional(
      t.String({
        example: '5b7d6cbd7503c445552a1664',
        description: 'Unique identifier for resource.',
        readOnly: true,
      }),
    ),
    time_created: t.ReadonlyOptional(
      t.String({
        example: '2018-08-30T09:51:59.737Z',
        description:
          '[ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) formatted string for when this resource was created.',
        readOnly: true,
      }),
    ),
    time_updated: t.ReadonlyOptional(
      t.String({
        example: '2018-08-30T09:51:59.737Z',
        description:
          '[ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) formatted string for when this resource was updated.',
        readOnly: true,
      }),
    ),
    label: t.Optional(
      t.String({
        example: 'Foo Bar',
        description:
          'A name or a label for this resource. This is used in the user interface, may be empty.',
      }),
    ),
    metadata: t.Optional(t.String()),
    text: t.Optional(t.String()),
    total: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  getSpotListsResponse200: t.Intersect([
    ResponseEnvelopeSchema,
    t.Object({ results: t.Optional(t.Array(SpotListSchema)) }),
  ]),
  getSpotListByIdParams: t.Object({ id: t.String() }),
  updateSpotListParams: t.Object({ id: t.String() }),
  deleteSpotListParams: t.Object({ id: t.String() }),
  getSpotListIdsByIdParams: t.Object({ id: t.String() }),
  addItemIdsSpotListParams: t.Object({ id: t.String() }),
  deleteItemIdFromSpotListParams: t.Object({ id: t.String(), itemId: t.String() }),
} as const

export type SetsModel = { [k in keyof typeof SetsModel]: UnwrapSchema<(typeof SetsModel)[k]> }
