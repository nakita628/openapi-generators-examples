import { t, type UnwrapSchema } from 'elysia'
import {
  DataAttributeSchema,
  DataAttributeDataTypeSchema,
  DataAttributeOptionsSchema,
  PolicySchema,
} from '../../components/schemas'

export const DataattributesCreateModel = {
  dataAttributesCreateBody: t.Object({
    name: t.String({ example: 'Status', description: 'Name of the data attribute.' }),
    description: t.Optional(
      t.String({
        example: 'The current status of the document.',
        description: 'Description of the data attribute.',
      }),
    ),
    dataType: DataAttributeDataTypeSchema,
    options: t.Optional(DataAttributeOptionsSchema),
    pinned: t.Optional(
      t.Boolean({
        description: 'Whether the data attribute is pinned to the top of document.',
        default: false,
      }),
    ),
  }),
  dataAttributesCreateResponse200: t.Object({
    data: t.Optional(DataAttributeSchema),
    policies: t.Optional(t.Array(PolicySchema)),
  }),
  dataAttributesCreateResponse429: t.Object({
    ok: t.Optional(t.Boolean({ example: false })),
    error: t.Optional(t.String({ example: 'rate_limit_exceeded' })),
    status: t.Optional(t.Number({ example: 429 })),
  }),
} as const

export type DataattributesCreateModel = {
  [k in keyof typeof DataattributesCreateModel]: UnwrapSchema<(typeof DataattributesCreateModel)[k]>
}
