import { t, type UnwrapSchema } from 'elysia'

export const CommitteeMeetingModel = {
  getCommitteeMeetingsQuery: t.Object({
    format: t.Optional(t.UnionEnum(['xml', 'json'], { default: 'xml' })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    fromDateTime: t.Optional(t.String()),
    toDateTime: t.Optional(t.String()),
  }),
  getCommitteeMeetingsByCongressParams: t.Object({
    congress: t.Integer({ format: 'int32', minimum: 1, maximum: 119 }),
  }),
  getCommitteeMeetingsByCongressQuery: t.Object({
    format: t.Optional(t.UnionEnum(['xml', 'json'], { default: 'xml' })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    fromDateTime: t.Optional(t.String()),
    toDateTime: t.Optional(t.String()),
  }),
  getCommitteeMeetingsByCongressAndChamberParams: t.Object({
    congress: t.Integer({ format: 'int32', minimum: 1, maximum: 119 }),
    chamber: t.UnionEnum(['house', 'senate', 'joint'], { default: undefined }),
  }),
  getCommitteeMeetingsByCongressAndChamberQuery: t.Object({
    format: t.Optional(t.UnionEnum(['xml', 'json'], { default: 'xml' })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    fromDateTime: t.Optional(t.String()),
    toDateTime: t.Optional(t.String()),
  }),
  getCommitteeMeetingByCongressChamberAndEventIdParams: t.Object({
    congress: t.Integer({ format: 'int32', minimum: 1, maximum: 119 }),
    chamber: t.UnionEnum(['house', 'senate', 'joint'], { default: undefined }),
    eventId: t.String(),
  }),
  getCommitteeMeetingByCongressChamberAndEventIdQuery: t.Object({
    format: t.Optional(t.UnionEnum(['xml', 'json'], { default: 'xml' })),
  }),
} as const

export type CommitteeMeetingModel = {
  [k in keyof typeof CommitteeMeetingModel]: UnwrapSchema<(typeof CommitteeMeetingModel)[k]>
}
