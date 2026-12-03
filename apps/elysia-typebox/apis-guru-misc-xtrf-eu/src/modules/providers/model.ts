import { t, type UnwrapSchema } from 'elysia'

export const ProvidersModel = {
  getAllIds_5Query: t.Object({
    updatedSince: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  }),
  getAllIds_4Query: t.Object({
    updatedSince: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  }),
  getById_4Params: t.Object({
    personId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  delete_8Params: t.Object({ personId: t.Integer({ format: 'int64', maximum: 9007199254740991 }) }),
  getContact_2Params: t.Object({
    personId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  getCustomFields_2Params: t.Object({
    personId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  sendInvitationsParams: t.Object({
    personId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  delete_9Params: t.Object({
    priceListId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  getById_5Params: t.Object({
    providerId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  getById_5Query: t.Object({ embed: t.Optional(t.String()) }),
  delete_10Params: t.Object({
    providerId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  getAddress_1Params: t.Object({
    providerId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  getCompetenciesParams: t.Object({
    providerId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  getContact_3Params: t.Object({
    providerId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  getCorrespondenceAddress_1Params: t.Object({
    providerId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  getCustomFields_3Params: t.Object({
    providerId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  sendInvitations_1Params: t.Object({
    providerId: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
} as const

export type ProvidersModel = {
  [k in keyof typeof ProvidersModel]: UnwrapSchema<(typeof ProvidersModel)[k]>
}
