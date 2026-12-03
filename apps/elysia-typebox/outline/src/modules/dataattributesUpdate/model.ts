import { t, type UnwrapSchema } from 'elysia'
import {
  DataAttributeSchema,
  DataAttributeOptionsSchema,
  PolicySchema,
} from '../../components/schemas'

export const DataattributesUpdateModel = {
  dataAttributesUpdateBody: t.Object({
    id: t.String({ format: 'uuid', description: 'Unique identifier for the data attribute.' }),
    name: t.String({ example: 'Status', description: 'Name of the data attribute.' }),
    description: t.Optional(t.String({ description: 'Description of the data attribute.' })),
    options: t.Optional(DataAttributeOptionsSchema),
    pinned: t.Optional(
      t.Boolean({ description: 'Whether the data attribute is pinned to the top of document.' }),
    ),
  }),
  dataAttributesUpdateResponse200: t.Object({
    data: t.Optional(DataAttributeSchema),
    policies: t.Optional(t.Array(PolicySchema)),
  }),
  dataAttributesUpdateResponse429: t.Object({
    ok: t.Optional(t.Boolean({ example: false })),
    error: t.Optional(t.String({ example: 'rate_limit_exceeded' })),
    status: t.Optional(t.Number({ example: 429 })),
  }),
} as const

export type DataattributesUpdateModel = {
  [k in keyof typeof DataattributesUpdateModel]: UnwrapSchema<(typeof DataattributesUpdateModel)[k]>
}
