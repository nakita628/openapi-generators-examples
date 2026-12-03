import { t, type UnwrapSchema } from 'elysia'
import { As2PartnerEntitySchema } from '../../components/schemas'

export const As2PartnersModel = {
  GetAs2PartnersQuery: t.Object({
    cursor: t.Optional(t.String()),
    per_page: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  GetAs2PartnersResponse200: t.Array(As2PartnerEntitySchema),
  PostAs2PartnersBody: t.Form({
    as2_station_id: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Id of As2Station for this partner',
    }),
    name: t.String({ description: 'AS2 Name' }),
    public_certificate: t.String(),
    server_certificate: t.Optional(
      t.String({ description: 'Remote server certificate security setting' }),
    ),
    uri: t.String({ description: 'URL base for AS2 responses' }),
  }),
  GetAs2PartnersIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  DeleteAs2PartnersIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  PatchAs2PartnersIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  PatchAs2PartnersIdBody: t.Form({
    name: t.Optional(t.String({ description: 'AS2 Name' })),
    public_certificate: t.Optional(t.String()),
    server_certificate: t.Optional(
      t.String({ description: 'Remote server certificate security setting' }),
    ),
    uri: t.Optional(t.String({ description: 'URL base for AS2 responses' })),
  }),
} as const

export type As2PartnersModel = {
  [k in keyof typeof As2PartnersModel]: UnwrapSchema<(typeof As2PartnersModel)[k]>
}
