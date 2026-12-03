import { t, type UnwrapSchema } from 'elysia'

export const HouseCommunicationModel = {
  getHouseCommunicationsQuery: t.Object({
    format: t.Optional(t.UnionEnum(['xml', 'json'], { default: 'xml' })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  getHouseCommunicationsByCongressParams: t.Object({
    congress: t.Integer({ format: 'int32', minimum: 1, maximum: 119 }),
  }),
  getHouseCommunicationsByCongressQuery: t.Object({
    format: t.Optional(t.UnionEnum(['xml', 'json'], { default: 'xml' })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  getHouseCommunicationsByCongressAndTypeParams: t.Object({
    congress: t.Integer({ format: 'int32', minimum: 1, maximum: 119 }),
    communicationType: t.UnionEnum(['ec', 'ml', 'pm', 'pt'], { default: undefined }),
  }),
  getHouseCommunicationsByCongressAndTypeQuery: t.Object({
    format: t.Optional(t.UnionEnum(['xml', 'json'], { default: 'xml' })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  getHouseCommunicationsByCongressTypeAndNumberParams: t.Object({
    congress: t.Integer({ format: 'int32', minimum: 1, maximum: 119 }),
    communicationType: t.UnionEnum(['ec', 'ml', 'pm', 'pt'], { default: undefined }),
    communicationNumber: t.Integer({ maximum: 9007199254740991 }),
  }),
  getHouseCommunicationsByCongressTypeAndNumberQuery: t.Object({
    format: t.Optional(t.UnionEnum(['xml', 'json'], { default: 'xml' })),
  }),
} as const

export type HouseCommunicationModel = {
  [k in keyof typeof HouseCommunicationModel]: UnwrapSchema<(typeof HouseCommunicationModel)[k]>
}
