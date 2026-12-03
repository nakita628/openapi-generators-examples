import { t, type UnwrapSchema } from 'elysia'

export const SenateCommunicationModel = {
  getSenateCommunicationsQuery: t.Object({
    format: t.Optional(t.UnionEnum(['xml', 'json'], { default: 'xml' })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  getSenateCommunicationsByCongressParams: t.Object({
    congress: t.Integer({ format: 'int32', minimum: 1, maximum: 119 }),
  }),
  getSenateCommunicationsByCongressQuery: t.Object({
    format: t.Optional(t.UnionEnum(['xml', 'json'], { default: 'xml' })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  getSenateCommunicationsByCongressAndTypeParams: t.Object({
    congress: t.Integer({ format: 'int32', minimum: 1, maximum: 119 }),
    communicationType: t.UnionEnum(['ec', 'pm', 'pom'], { default: undefined }),
  }),
  getSenateCommunicationsByCongressAndTypeQuery: t.Object({
    format: t.Optional(t.UnionEnum(['xml', 'json'], { default: 'xml' })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  getSenateCommunicationByCongressTypeAndNumberParams: t.Object({
    congress: t.Integer({ format: 'int32', minimum: 1, maximum: 119 }),
    communicationType: t.UnionEnum(['ec', 'pm', 'pom'], { default: undefined }),
    communicationNumber: t.Integer({ maximum: 9007199254740991 }),
  }),
  getSenateCommunicationByCongressTypeAndNumberQuery: t.Object({
    format: t.Optional(t.UnionEnum(['xml', 'json'], { default: 'xml' })),
  }),
} as const

export type SenateCommunicationModel = {
  [k in keyof typeof SenateCommunicationModel]: UnwrapSchema<(typeof SenateCommunicationModel)[k]>
}
