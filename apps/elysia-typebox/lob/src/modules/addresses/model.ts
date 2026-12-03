import { t, type UnwrapSchema } from 'elysia'
import {
  AddressSchema,
  DateFilterSchema,
  ListSchema,
  MetadataSchema,
} from '../../components/schemas'

export const AddressesModel = {
  addresses_listQuery: t.Object({
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 100, example: 10, default: 10 })),
    'before/after': t.Optional(
      t.Intersect([
        t.Object({
          before: t.Optional(
            t.String({
              description:
                'A reference to a list entry used for paginating to the previous set of entries. This field is pre-populated in the `previous_url` field in the return response.\n',
            }),
          ),
          after: t.Optional(
            t.String({
              description:
                'A reference to a list entry used for paginating to the next set of entries. This field is pre-populated in the `next_url` field in the return response.\n',
            }),
          ),
        }),
        t.Union([t.Unknown(), t.Unknown()]),
      ]),
    ),
    include: t.Optional(t.Array(t.String())),
    date_created: t.Optional(DateFilterSchema),
    metadata: t.Optional(MetadataSchema),
  }),
  addresses_listResponse200: t.Intersect([
    ListSchema,
    t.Object({ data: t.Optional(t.Array(AddressSchema, { description: 'list of addresses' })) }),
  ]),
  address_retrieveParams: t.Object({
    adr_id: t.String({
      pattern: '^adr_[a-zA-Z0-9]+$',
      description: 'Unique identifier prefixed with `adr_`.',
    }),
  }),
  address_deleteParams: t.Object({
    adr_id: t.String({
      pattern: '^adr_[a-zA-Z0-9]+$',
      description: 'Unique identifier prefixed with `adr_`.',
    }),
  }),
} as const

export type AddressesModel = {
  [k in keyof typeof AddressesModel]: UnwrapSchema<(typeof AddressesModel)[k]>
}
