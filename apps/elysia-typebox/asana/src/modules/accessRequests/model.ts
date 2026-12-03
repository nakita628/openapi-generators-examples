import { t, type UnwrapSchema } from 'elysia'
import {
  AccessRequestCreateRequestSchema,
  AccessRequestResponseSchema,
  EmptyResponseSchema,
} from '../../components/schemas'

export const AccessRequestsModel = {
  getAccessRequestsQuery: t.Object({
    target: t.String(),
    user: t.Optional(t.String()),
    opt_pretty: t.Optional(t.Boolean()),
    opt_fields: t.Optional(
      t.Array(
        t.UnionEnum(['approval_status', 'message', 'requester', 'requester.name', 'target'], {
          default: undefined,
        }),
      ),
    ),
  }),
  getAccessRequestsResponse200: t.Object({
    data: t.Optional(t.Array(AccessRequestResponseSchema)),
  }),
  createAccessRequestBody: t.Object({ data: t.Optional(AccessRequestCreateRequestSchema) }),
  createAccessRequestResponse201: t.Object({ data: t.Optional(AccessRequestResponseSchema) }),
  approveAccessRequestParams: t.Object({ access_request_gid: t.String() }),
  approveAccessRequestResponse200: t.Object({ data: t.Optional(EmptyResponseSchema) }),
  rejectAccessRequestParams: t.Object({ access_request_gid: t.String() }),
  rejectAccessRequestResponse200: t.Object({ data: t.Optional(EmptyResponseSchema) }),
} as const

export type AccessRequestsModel = {
  [k in keyof typeof AccessRequestsModel]: UnwrapSchema<(typeof AccessRequestsModel)[k]>
}
