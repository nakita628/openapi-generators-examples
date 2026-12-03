import { t, type UnwrapSchema } from 'elysia'
import { As2StationEntitySchema } from '../../components/schemas'

export const As2StationsModel = {
  GetAs2StationsQuery: t.Object({
    cursor: t.Optional(t.String()),
    per_page: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  GetAs2StationsResponse200: t.Array(As2StationEntitySchema),
  PostAs2StationsBody: t.Form({
    name: t.String({ description: 'AS2 Name' }),
    private_key: t.String(),
    private_key_password: t.Optional(t.String()),
    public_certificate: t.String(),
  }),
  GetAs2StationsIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  DeleteAs2StationsIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  PatchAs2StationsIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  PatchAs2StationsIdBody: t.Form({
    name: t.Optional(t.String({ description: 'AS2 Name' })),
    private_key: t.Optional(t.String()),
    private_key_password: t.Optional(t.String()),
    public_certificate: t.Optional(t.String()),
  }),
} as const

export type As2StationsModel = {
  [k in keyof typeof As2StationsModel]: UnwrapSchema<(typeof As2StationsModel)[k]>
}
