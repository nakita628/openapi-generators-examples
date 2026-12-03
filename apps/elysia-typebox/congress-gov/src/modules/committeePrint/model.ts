import { t, type UnwrapSchema } from 'elysia'

export const CommitteePrintModel = {
  getCommitteePrintsQuery: t.Object({
    format: t.Optional(t.UnionEnum(['xml', 'json'], { default: 'xml' })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    fromDateTime: t.Optional(t.String()),
    toDateTime: t.Optional(t.String()),
  }),
  getCommitteePrintsByCongressParams: t.Object({
    congress: t.Integer({ format: 'int32', minimum: 1, maximum: 119 }),
  }),
  getCommitteePrintsByCongressQuery: t.Object({
    format: t.Optional(t.UnionEnum(['xml', 'json'], { default: 'xml' })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    fromDateTime: t.Optional(t.String()),
    toDateTime: t.Optional(t.String()),
  }),
  getCommitteePrintsByCongressAndChamberParams: t.Object({
    congress: t.Integer({ format: 'int32', minimum: 1, maximum: 119 }),
    chamber: t.UnionEnum(['house', 'senate', 'joint'], { default: undefined }),
  }),
  getCommitteePrintsByCongressAndChamberQuery: t.Object({
    format: t.Optional(t.UnionEnum(['xml', 'json'], { default: 'xml' })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    fromDateTime: t.Optional(t.String()),
    toDateTime: t.Optional(t.String()),
  }),
  getCommitteePrintByCongressChamberAndJacketNumberParams: t.Object({
    congress: t.Integer({ format: 'int32', minimum: 1, maximum: 119 }),
    chamber: t.UnionEnum(['house', 'senate', 'joint'], { default: undefined }),
    jacketNumber: t.Integer({ maximum: 9007199254740991 }),
  }),
  getCommitteePrintByCongressChamberAndJacketNumberQuery: t.Object({
    format: t.Optional(t.UnionEnum(['xml', 'json'], { default: 'xml' })),
  }),
  getCommitteePrintTextParams: t.Object({
    congress: t.Integer({ format: 'int32', minimum: 1, maximum: 119 }),
    chamber: t.UnionEnum(['house', 'senate', 'joint'], { default: undefined }),
    jacketNumber: t.Integer({ maximum: 9007199254740991 }),
  }),
  getCommitteePrintTextQuery: t.Object({
    format: t.Optional(t.UnionEnum(['xml', 'json'], { default: 'xml' })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
} as const

export type CommitteePrintModel = {
  [k in keyof typeof CommitteePrintModel]: UnwrapSchema<(typeof CommitteePrintModel)[k]>
}
