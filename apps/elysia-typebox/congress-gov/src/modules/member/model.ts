import { t, type UnwrapSchema } from 'elysia'

export const MemberModel = {
  getMembersQuery: t.Object({
    format: t.Optional(t.UnionEnum(['xml', 'json'], { default: 'xml' })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    fromDateTime: t.Optional(t.String()),
    toDateTime: t.Optional(t.String()),
    currentMember: t.Optional(t.Boolean({ example: true })),
  }),
  getMemberByBioguideIdParams: t.Object({ bioguideId: t.String() }),
  getMemberByBioguideIdQuery: t.Object({
    format: t.Optional(t.UnionEnum(['xml', 'json'], { default: 'xml' })),
  }),
  getMemberSponsoredLegislationParams: t.Object({ bioguideId: t.String() }),
  getMemberSponsoredLegislationQuery: t.Object({
    format: t.Optional(t.UnionEnum(['xml', 'json'], { default: 'xml' })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  getMemberCosponsoredLegislationParams: t.Object({ bioguideId: t.String() }),
  getMemberCosponsoredLegislationQuery: t.Object({
    format: t.Optional(t.UnionEnum(['xml', 'json'], { default: 'xml' })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  getMembersByCongressNumberParams: t.Object({
    congress: t.Integer({ format: 'int32', minimum: 1, maximum: 119 }),
  }),
  getMembersByCongressNumberQuery: t.Object({
    format: t.Optional(t.UnionEnum(['xml', 'json'], { default: 'xml' })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    currentMember: t.Optional(t.Boolean({ example: true })),
  }),
  getMembersByStateCodeParams: t.Object({ bioguideId: t.String() }),
  getMembersByStateCodeQuery: t.Object({
    format: t.Optional(t.UnionEnum(['xml', 'json'], { default: 'xml' })),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    currentMember: t.Optional(t.Boolean({ example: true })),
  }),
  getMembersByStateAndDistrictParams: t.Object({
    bioguideId: t.String(),
    district: t.Integer({ maximum: 9007199254740991 }),
  }),
  getMembersByStateAndDistrictQuery: t.Object({
    format: t.Optional(t.UnionEnum(['xml', 'json'], { default: 'xml' })),
    currentMember: t.Optional(t.Boolean({ example: true })),
  }),
  getMembersByCongressStateAndDistrictParams: t.Object({
    stateCode: t.String(),
    district: t.Integer({ maximum: 9007199254740991 }),
    congress: t.Integer({ format: 'int32', minimum: 1, maximum: 119 }),
  }),
  getMembersByCongressStateAndDistrictQuery: t.Object({
    format: t.Optional(t.UnionEnum(['xml', 'json'], { default: 'xml' })),
    currentMember: t.Optional(t.Boolean({ example: true })),
  }),
} as const

export type MemberModel = { [k in keyof typeof MemberModel]: UnwrapSchema<(typeof MemberModel)[k]> }
