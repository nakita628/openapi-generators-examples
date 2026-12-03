import { t, type UnwrapSchema } from 'elysia'
import { ItemSchema, ResponseEnvelopeSchema } from '../../components/schemas'

export const ItemsModel = {
  getItemsQuery: t.Object({
    after: t.Optional(t.Date()),
    after_id: t.Optional(t.String()),
    after_code: t.Optional(t.String()),
    before: t.Optional(t.String()),
    before_id: t.Optional(t.String()),
    before_code: t.Optional(t.String()),
    from: t.Optional(t.String()),
    from_id: t.Optional(t.String()),
    from_code: t.Optional(t.String()),
    id_only: t.Optional(t.Boolean({ default: false })),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991, default: 100 })),
    populate: t.Optional(t.String()),
    results_only: t.Optional(t.Boolean({ default: false })),
    select: t.Optional(t.String()),
    sort: t.Optional(t.String({ default: '-id' })),
    until: t.Optional(t.String()),
    until_id: t.Optional(t.String()),
    timeout_s: t.Optional(t.Number()),
    until_code: t.Optional(t.String()),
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
    code_hex: t.Optional(
      t.String({
        example: 'deadbeef',
        description:
          'String representation of the unique code that this item transmits. By default this is a hexadecimal representation. This number could be so long (> 40 bytes!) that a decimal representation would be useless to generate.',
      }),
    ),
    is_present: t.Optional(t.Boolean()),
    label: t.Optional(
      t.String({
        example: 'Foo Bar',
        description:
          'A name or a label for this resource. This is used in the user interface, may be empty.',
      }),
    ),
    location: t.ReadonlyOptional(
      t.String({
        example: '5b7d6cbd7503c445552a1664',
        description: 'Unique identifier for resource.',
        readOnly: true,
      }),
    ),
    metadata: t.Optional(t.String()),
    move_count: t.ReadonlyOptional(
      t.Integer({
        maximum: 9007199254740991,
        example: 4523,
        description:
          "How many times this item moved since it's created on this server. Note that it is likely that not all moved events are available in the events (they are deleted after a configurable number of time). This field is never decreases. It gives a good indication of the usage of this item.",
        readOnly: true,
      }),
    ),
    protocol: t.Optional(
      t.UnionEnum(
        ['altbeacon', 'uniwear', 'nfc', 'generic', 'eddystone', 'epcgen2', 'ibeacon', 'nanoble'],
        {
          example: 'epcgen2',
          description: 'Type of protocol that was used to decode this item.',
          default: undefined,
        },
      ),
    ),
    sets: t.ReadonlyOptional(
      t.String({
        example: '5b7d6cbd7503c445552a1664',
        description: 'Unique identifier for resource.',
        readOnly: true,
      }),
    ),
    technology: t.Optional(
      t.UnionEnum(['bluetooth', 'optical', 'rfid'], {
        example: 'rfid',
        description: 'Type of technology that was used to detect this item.',
        default: undefined,
      }),
    ),
    text: t.Optional(t.String()),
    time_last_present: t.Optional(t.String()),
    time_moved: t.ReadonlyOptional(
      t.String({
        example: '2018-08-30T09:51:59.737Z',
        description:
          'Last time this item moved. This is the last time that the location for this item was changed.',
        readOnly: true,
      }),
    ),
    type: t.Optional(
      t.UnionEnum(['barcode', 'bluetitan', 'gbtag', 'relay', 'smarttag', 'tag'], {
        example: 'tag',
        description: 'Type of item.',
        default: undefined,
      }),
    ),
  }),
  getItemsResponse200: t.Intersect([
    ResponseEnvelopeSchema,
    t.Object({ results: t.Optional(t.Array(ItemSchema)) }),
  ]),
  getItemByIdParams: t.Object({ id: t.String() }),
  updateItemParams: t.Object({ id: t.String() }),
  deleteItemParams: t.Object({ id: t.String() }),
} as const

export type ItemsModel = { [k in keyof typeof ItemsModel]: UnwrapSchema<(typeof ItemsModel)[k]> }
