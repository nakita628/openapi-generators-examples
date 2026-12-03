import { t, type UnwrapSchema } from 'elysia'

export const HouseRequirementModel = {
  getHouseRequirementsQuery: t.Object({
    format: t.Optional(t.UnionEnum(['xml', 'json'], { default: 'xml' })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  getHouseRequirementByNumberParams: t.Object({
    requirementNumber: t.Integer({ maximum: 9007199254740991 }),
  }),
  getHouseRequirementByNumberQuery: t.Object({
    format: t.Optional(t.UnionEnum(['xml', 'json'], { default: 'xml' })),
  }),
  getHouseRequirementMatchingCommunicationsParams: t.Object({
    requirementNumber: t.Integer({ maximum: 9007199254740991 }),
  }),
  getHouseRequirementMatchingCommunicationsQuery: t.Object({
    format: t.Optional(t.UnionEnum(['xml', 'json'], { default: 'xml' })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
} as const

export type HouseRequirementModel = {
  [k in keyof typeof HouseRequirementModel]: UnwrapSchema<(typeof HouseRequirementModel)[k]>
}
