import { t, type UnwrapSchema } from 'elysia'
import { PaginationMetaSchema, TelephonyCredentialSchema } from '../../components/schemas'

export const TelephonyCredentialsModel = {
  findTelephonyCredentialsQuery: t.Object({
    'page[number]': t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    'page[size]': t.Optional(t.Integer({ minimum: 1, maximum: 250, default: 20 })),
    'filter[tag]': t.Optional(t.String()),
    'filter[name]': t.Optional(t.String()),
    'filter[status]': t.Optional(t.String()),
    'filter[resource_id]': t.Optional(t.String()),
    'filter[sip_username]': t.Optional(t.String()),
  }),
  findTelephonyCredentialsResponse200: t.Object(
    {
      data: t.Optional(t.Array(TelephonyCredentialSchema)),
      meta: t.Optional(PaginationMetaSchema),
    },
    { title: 'Get All Telephony Credential Response' },
  ),
  CreateTelephonyCredentialResponse201: t.Object(
    { data: t.Optional(TelephonyCredentialSchema) },
    { title: 'Telephony Credential Response' },
  ),
  listTagsQuery: t.Object({
    'page[number]': t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })),
    'page[size]': t.Optional(t.Integer({ minimum: 1, maximum: 250, default: 20 })),
  }),
  listTagsResponse200: t.Object(
    {
      data: t.Optional(
        t.Array(
          t.Object({
            amount: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
            tag: t.Optional(t.String({ example: 'a_tag' })),
          }),
        ),
      ),
      meta: t.Optional(PaginationMetaSchema),
    },
    { title: 'List Tags Response' },
  ),
  getTelephonyCredentialParams: t.Object({ id: t.String() }),
  getTelephonyCredentialResponse200: t.Object(
    { data: t.Optional(TelephonyCredentialSchema) },
    { title: 'Telephony Credential Response' },
  ),
  DeleteTelephonyCredentialParams: t.Object({ id: t.String() }),
  DeleteTelephonyCredentialResponse200: t.Object(
    { data: t.Optional(TelephonyCredentialSchema) },
    { title: 'Telephony Credential Response' },
  ),
  UpdateTelephonyCredentialParams: t.Object({ id: t.String() }),
  UpdateTelephonyCredentialResponse200: t.Object(
    { data: t.Optional(TelephonyCredentialSchema) },
    { title: 'Telephony Credential Response' },
  ),
  telephonyCredentialActionParams: t.Object({
    id: t.String(),
    action: t.UnionEnum(['activate', 'deactivate'], { default: undefined }),
  }),
  telephonyCredentialActionResponse200: t.Object(
    { data: t.Optional(TelephonyCredentialSchema) },
    { title: 'Telephony Credential Response' },
  ),
  CreateTelephonyCredentialTokenParams: t.Object({ id: t.String() }),
} as const

export type TelephonyCredentialsModel = {
  [k in keyof typeof TelephonyCredentialsModel]: UnwrapSchema<(typeof TelephonyCredentialsModel)[k]>
}
