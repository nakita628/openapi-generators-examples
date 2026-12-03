import { t, type UnwrapSchema } from 'elysia'
import { AttributeSchema } from '../../components/schemas'

export const AttributesModel = {
  getAttributesComputedQuery: t.Object({
    all: t.Optional(t.Boolean()),
    userId: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    deviceId: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    groupId: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    refresh: t.Optional(t.Boolean()),
  }),
  getAttributesComputedResponse200: t.Array(AttributeSchema),
  putAttributesComputedByIdParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  deleteAttributesComputedByIdParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
} as const

export type AttributesModel = {
  [k in keyof typeof AttributesModel]: UnwrapSchema<(typeof AttributesModel)[k]>
}
