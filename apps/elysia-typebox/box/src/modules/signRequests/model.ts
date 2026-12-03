import { t, type UnwrapSchema } from 'elysia'

export const SignRequestsModel = {
  post_sign_requests_id_cancelParams: t.Object({ sign_request_id: t.String() }),
  post_sign_requests_id_resendParams: t.Object({ sign_request_id: t.String() }),
  get_sign_requests_idParams: t.Object({ sign_request_id: t.String() }),
  get_sign_requestsQuery: t.Object({
    marker: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ format: 'int64', maximum: 1000 })),
    senders: t.Optional(t.Array(t.String())),
    shared_requests: t.Optional(t.Boolean({ default: false })),
  }),
} as const

export type SignRequestsModel = {
  [k in keyof typeof SignRequestsModel]: UnwrapSchema<(typeof SignRequestsModel)[k]>
}
