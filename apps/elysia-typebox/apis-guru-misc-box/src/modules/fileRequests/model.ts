import { t, type UnwrapSchema } from 'elysia'

export const FileRequestsModel = {
  get_file_requests_idParams: t.Object({ file_request_id: t.String() }),
  put_file_requests_idParams: t.Object({ file_request_id: t.String() }),
  put_file_requests_idHeaders: t.Object({ 'if-match': t.Optional(t.String()) }),
  delete_file_requests_idParams: t.Object({ file_request_id: t.String() }),
  post_file_requests_id_copyParams: t.Object({ file_request_id: t.String() }),
} as const

export type FileRequestsModel = {
  [k in keyof typeof FileRequestsModel]: UnwrapSchema<(typeof FileRequestsModel)[k]>
}
