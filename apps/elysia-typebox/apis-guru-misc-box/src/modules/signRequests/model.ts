import { t, type UnwrapSchema } from 'elysia'

export const SignRequestsModel = {
  get_sign_requestsQuery: t.Object({
    marker: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ format: 'int64', maximum: 1000 })),
  }),
  get_sign_requests_idParams: t.Object({ sign_request_id: t.String() }),
  post_sign_requests_id_cancelParams: t.Object({ sign_request_id: t.String() }),
  post_sign_requests_id_resendParams: t.Object({ sign_request_id: t.String() }),
} as const

export type SignRequestsModel = {
  [k in keyof typeof SignRequestsModel]: UnwrapSchema<(typeof SignRequestsModel)[k]>
}
