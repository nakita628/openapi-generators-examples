import { t, type UnwrapSchema } from 'elysia'

export const RequestModel = {
  get_request_by_job_idParams: t.Object({ match_id: t.String() }),
  post_request_by_job_idParams: t.Object({ match_id: t.Integer({ maximum: 9007199254740991 }) }),
} as const

export type RequestModel = {
  [k in keyof typeof RequestModel]: UnwrapSchema<(typeof RequestModel)[k]>
}
