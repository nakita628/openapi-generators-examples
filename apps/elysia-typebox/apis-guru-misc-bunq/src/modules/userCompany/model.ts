import { t, type UnwrapSchema } from 'elysia'
import { ErrorSchema, UserCompanyNameListingSchema } from '../../components/schemas'

export const UserCompanyModel = {
  READ_UserCompanyParams: t.Object({ itemId: t.Integer({ maximum: 9007199254740991 }) }),
  READ_UserCompanyHeaders: t.Object({
    'cache-control': t.Optional(t.String()),
    'user-agent': t.String(),
    'x-bunq-language': t.Optional(t.String()),
    'x-bunq-region': t.Optional(t.String()),
    'x-bunq-client-request-id': t.Optional(t.String()),
    'x-bunq-geolocation': t.Optional(t.String()),
    'x-bunq-client-authentication': t.String(),
  }),
  READ_UserCompanyResponse400: t.Object({ Error: t.Optional(ErrorSchema) }),
  UPDATE_UserCompanyParams: t.Object({ itemId: t.Integer({ maximum: 9007199254740991 }) }),
  UPDATE_UserCompanyHeaders: t.Object({
    'cache-control': t.Optional(t.String()),
    'user-agent': t.String(),
    'x-bunq-language': t.Optional(t.String()),
    'x-bunq-region': t.Optional(t.String()),
    'x-bunq-client-request-id': t.Optional(t.String()),
    'x-bunq-geolocation': t.Optional(t.String()),
    'x-bunq-client-authentication': t.String(),
  }),
  UPDATE_UserCompanyResponse400: t.Object({ Error: t.Optional(ErrorSchema) }),
  List_all_Name_for_UserCompanyParams: t.Object({
    'user-companyID': t.Integer({ maximum: 9007199254740991 }),
  }),
  List_all_Name_for_UserCompanyHeaders: t.Object({
    'cache-control': t.Optional(t.String()),
    'user-agent': t.String(),
    'x-bunq-language': t.Optional(t.String()),
    'x-bunq-region': t.Optional(t.String()),
    'x-bunq-client-request-id': t.Optional(t.String()),
    'x-bunq-geolocation': t.Optional(t.String()),
    'x-bunq-client-authentication': t.String(),
  }),
  List_all_Name_for_UserCompanyResponse200: t.Array(UserCompanyNameListingSchema),
  List_all_Name_for_UserCompanyResponse400: t.Object({ Error: t.Optional(ErrorSchema) }),
} as const

export type UserCompanyModel = {
  [k in keyof typeof UserCompanyModel]: UnwrapSchema<(typeof UserCompanyModel)[k]>
}
