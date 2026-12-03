import { t, type UnwrapSchema } from 'elysia'
import { ClientSchema } from '../../components/schemas'

export const ClientsModel = {
  GetClientListQuery: t.Object({
    paginated: t.Optional(t.Boolean()),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 500, default: 10 })),
    offset: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
  }),
  GetClientListResponse200: t.Array(ClientSchema),
  VerifyClientBody: t.Object(
    { token: t.String({ description: 'A JWT that represents the active client.' }) },
    { additionalProperties: false },
  ),
  GetClientParams: t.Object({ client_id: t.String() }),
  RevokeClientParams: t.Object({ client_id: t.String() }),
} as const

export type ClientsModel = {
  [k in keyof typeof ClientsModel]: UnwrapSchema<(typeof ClientsModel)[k]>
}
