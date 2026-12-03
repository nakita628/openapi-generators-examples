import { t, type UnwrapSchema } from 'elysia'

export const NominationModel = {
  getNominationsQuery: t.Object({
    format: t.Optional(t.UnionEnum(['xml', 'json'], { default: 'xml' })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    fromDateTime: t.Optional(t.String()),
    toDateTime: t.Optional(t.String()),
  }),
  getNominationsByCongressParams: t.Object({
    congress: t.Integer({ format: 'int32', minimum: 1, maximum: 119 }),
  }),
  getNominationsByCongressQuery: t.Object({
    format: t.Optional(t.UnionEnum(['xml', 'json'], { default: 'xml' })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    fromDateTime: t.Optional(t.String()),
    toDateTime: t.Optional(t.String()),
  }),
  getNominationByCongressAndNumberParams: t.Object({
    congress: t.Integer({ format: 'int32', minimum: 1, maximum: 119 }),
    nominationNumber: t.Integer({ maximum: 9007199254740991 }),
  }),
  getNominationByCongressAndNumberQuery: t.Object({
    format: t.Optional(t.UnionEnum(['xml', 'json'], { default: 'xml' })),
  }),
  getNomineesForNominationPositionParams: t.Object({
    congress: t.Integer({ format: 'int32', minimum: 1, maximum: 119 }),
    nominationNumber: t.Integer({ maximum: 9007199254740991 }),
    ordinal: t.Integer({ maximum: 9007199254740991 }),
  }),
  getNomineesForNominationPositionQuery: t.Object({
    format: t.Optional(t.UnionEnum(['xml', 'json'], { default: 'xml' })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  getNominationActionsParams: t.Object({
    congress: t.Integer({ format: 'int32', minimum: 1, maximum: 119 }),
    nominationNumber: t.Integer({ maximum: 9007199254740991 }),
  }),
  getNominationActionsQuery: t.Object({
    format: t.Optional(t.UnionEnum(['xml', 'json'], { default: 'xml' })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  getNominationCommitteesParams: t.Object({
    congress: t.Integer({ format: 'int32', minimum: 1, maximum: 119 }),
    nominationNumber: t.Integer({ maximum: 9007199254740991 }),
  }),
  getNominationCommitteesQuery: t.Object({
    format: t.Optional(t.UnionEnum(['xml', 'json'], { default: 'xml' })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  getNominationHearingsParams: t.Object({
    congress: t.Integer({ format: 'int32', minimum: 1, maximum: 119 }),
    nominationNumber: t.Integer({ maximum: 9007199254740991 }),
  }),
  getNominationHearingsQuery: t.Object({
    format: t.Optional(t.UnionEnum(['xml', 'json'], { default: 'xml' })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
} as const

export type NominationModel = {
  [k in keyof typeof NominationModel]: UnwrapSchema<(typeof NominationModel)[k]>
}
