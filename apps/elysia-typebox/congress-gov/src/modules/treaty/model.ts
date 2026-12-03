import { t, type UnwrapSchema } from 'elysia'

export const TreatyModel = {
  getTreatiesQuery: t.Object({
    format: t.Optional(t.UnionEnum(['xml', 'json'], { default: 'xml' })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    fromDateTime: t.Optional(t.String()),
    toDateTime: t.Optional(t.String()),
  }),
  getTreatiesByCongressParams: t.Object({
    congress: t.Integer({ format: 'int32', minimum: 1, maximum: 119 }),
  }),
  getTreatiesByCongressQuery: t.Object({
    format: t.Optional(t.UnionEnum(['xml', 'json'], { default: 'xml' })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    fromDateTime: t.Optional(t.String()),
    toDateTime: t.Optional(t.String()),
  }),
  getTreatyByCongressAndNumberParams: t.Object({
    congress: t.Integer({ format: 'int32', minimum: 1, maximum: 119 }),
    treatyNumber: t.Integer({ maximum: 9007199254740991 }),
  }),
  getTreatyByCongressAndNumberQuery: t.Object({
    format: t.Optional(t.UnionEnum(['xml', 'json'], { default: 'xml' })),
  }),
  getTreatyPartitionParams: t.Object({
    congress: t.Integer({ format: 'int32', minimum: 1, maximum: 119 }),
    treatyNumber: t.Integer({ maximum: 9007199254740991 }),
    treatySuffix: t.String(),
  }),
  getTreatyPartitionQuery: t.Object({
    format: t.Optional(t.UnionEnum(['xml', 'json'], { default: 'xml' })),
  }),
  getTreatyActionsParams: t.Object({
    congress: t.Integer({ format: 'int32', minimum: 1, maximum: 119 }),
    treatyNumber: t.Integer({ maximum: 9007199254740991 }),
  }),
  getTreatyActionsQuery: t.Object({
    format: t.Optional(t.UnionEnum(['xml', 'json'], { default: 'xml' })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  getTreatyPartitionActionsParams: t.Object({
    congress: t.Integer({ format: 'int32', minimum: 1, maximum: 119 }),
    treatyNumber: t.Integer({ maximum: 9007199254740991 }),
    treatySuffix: t.String(),
  }),
  getTreatyPartitionActionsQuery: t.Object({
    format: t.Optional(t.UnionEnum(['xml', 'json'], { default: 'xml' })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  getTreatyCommitteesParams: t.Object({
    congress: t.Integer({ format: 'int32', minimum: 1, maximum: 119 }),
    treatyNumber: t.Integer({ maximum: 9007199254740991 }),
  }),
  getTreatyCommitteesQuery: t.Object({
    format: t.Optional(t.UnionEnum(['xml', 'json'], { default: 'xml' })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
} as const

export type TreatyModel = { [k in keyof typeof TreatyModel]: UnwrapSchema<(typeof TreatyModel)[k]> }
