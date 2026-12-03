import { t, type UnwrapSchema } from 'elysia'

export const CommitteeModel = {
  getCommitteesQuery: t.Object({
    format: t.Optional(t.UnionEnum(['xml', 'json'], { default: 'xml' })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    fromDateTime: t.Optional(t.String()),
    toDateTime: t.Optional(t.String()),
  }),
  getCommitteesByChamberParams: t.Object({
    congress: t.UnionEnum(['house', 'senate', 'joint'], { default: undefined }),
  }),
  getCommitteesByChamberQuery: t.Object({
    format: t.Optional(t.UnionEnum(['xml', 'json'], { default: 'xml' })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    fromDateTime: t.Optional(t.String()),
    toDateTime: t.Optional(t.String()),
  }),
  getCommitteesByCongressParams: t.Object({
    congress: t.Integer({ format: 'int32', minimum: 1, maximum: 119 }),
  }),
  getCommitteesByCongressQuery: t.Object({
    format: t.Optional(t.UnionEnum(['xml', 'json'], { default: 'xml' })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    fromDateTime: t.Optional(t.String()),
    toDateTime: t.Optional(t.String()),
  }),
  getCommitteesByCongressAndChamberParams: t.Object({
    congress: t.Integer({ format: 'int32', minimum: 1, maximum: 119 }),
    committeeCode: t.UnionEnum(['house', 'senate', 'joint'], { default: undefined }),
  }),
  getCommitteesByCongressAndChamberQuery: t.Object({
    format: t.Optional(t.UnionEnum(['xml', 'json'], { default: 'xml' })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    fromDateTime: t.Optional(t.String()),
    toDateTime: t.Optional(t.String()),
  }),
  getCommitteeByChamberAndCodeParams: t.Object({
    congress: t.UnionEnum(['house', 'senate', 'joint'], { default: undefined }),
    committeeCode: t.String(),
  }),
  getCommitteeByChamberAndCodeQuery: t.Object({
    format: t.Optional(t.UnionEnum(['xml', 'json'], { default: 'xml' })),
  }),
  getCommitteeByCongressChamberAndCodeParams: t.Object({
    congress: t.Integer({ format: 'int32', minimum: 1, maximum: 119 }),
    committeeCode: t.String(),
  }),
  getCommitteeByCongressChamberAndCodeQuery: t.Object({
    format: t.Optional(t.UnionEnum(['xml', 'json'], { default: 'xml' })),
  }),
  getCommitteeBillsParams: t.Object({
    congress: t.UnionEnum(['house', 'senate', 'joint'], { default: undefined }),
    committeeCode: t.String(),
  }),
  getCommitteeBillsQuery: t.Object({
    format: t.Optional(t.UnionEnum(['xml', 'json'], { default: 'xml' })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    fromDateTime: t.Optional(t.String()),
    toDateTime: t.Optional(t.String()),
  }),
  getCommitteeReportsByCommitteeParams: t.Object({
    congress: t.UnionEnum(['house', 'senate', 'joint'], { default: undefined }),
    committeeCode: t.String(),
  }),
  getCommitteeReportsByCommitteeQuery: t.Object({
    format: t.Optional(t.UnionEnum(['xml', 'json'], { default: 'xml' })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    fromDateTime: t.Optional(t.String()),
    toDateTime: t.Optional(t.String()),
  }),
  getCommitteeNominationsParams: t.Object({
    congress: t.UnionEnum(['house', 'senate', 'joint'], { default: undefined }),
    committeeCode: t.String(),
  }),
  getCommitteeNominationsQuery: t.Object({
    format: t.Optional(t.UnionEnum(['xml', 'json'], { default: 'xml' })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  getCommitteeHouseCommunicationsParams: t.Object({
    congress: t.String({ default: 'house' }),
    committeeCode: t.String(),
  }),
  getCommitteeHouseCommunicationsQuery: t.Object({
    format: t.Optional(t.UnionEnum(['xml', 'json'], { default: 'xml' })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  getCommitteeSenateCommunicationsParams: t.Object({
    congress: t.String({ default: 'senate' }),
    committeeCode: t.String(),
  }),
  getCommitteeSenateCommunicationsQuery: t.Object({
    format: t.Optional(t.UnionEnum(['xml', 'json'], { default: 'xml' })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
} as const

export type CommitteeModel = {
  [k in keyof typeof CommitteeModel]: UnwrapSchema<(typeof CommitteeModel)[k]>
}
