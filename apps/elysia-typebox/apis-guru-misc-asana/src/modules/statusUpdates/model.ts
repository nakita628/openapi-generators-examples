import { t, type UnwrapSchema } from 'elysia'
import {
  EmptyResponseSchema,
  StatusUpdateCompactSchema,
  StatusUpdateRequestSchema,
  StatusUpdateResponseSchema,
} from '../../components/schemas'

export const StatusUpdatesModel = {
  getStatusesForObjectQuery: t.Object({
    opt_pretty: t.Optional(t.Boolean()),
    opt_fields: t.Optional(t.Array(t.String())),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    offset: t.Optional(t.String()),
    parent: t.String(),
    created_since: t.Optional(t.Date()),
  }),
  getStatusesForObjectResponse200: t.Object({
    data: t.Optional(t.Array(StatusUpdateCompactSchema)),
  }),
  createStatusForObjectQuery: t.Object({
    opt_pretty: t.Optional(t.Boolean()),
    opt_fields: t.Optional(t.Array(t.String())),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    offset: t.Optional(t.String()),
  }),
  createStatusForObjectBody: t.Object({ data: t.Optional(StatusUpdateRequestSchema) }),
  createStatusForObjectResponse201: t.Object({ data: t.Optional(StatusUpdateResponseSchema) }),
  getStatusParams: t.Object({ status_gid: t.String() }),
  getStatusQuery: t.Object({
    opt_pretty: t.Optional(t.Boolean()),
    opt_fields: t.Optional(t.Array(t.String())),
  }),
  getStatusResponse200: t.Object({ data: t.Optional(StatusUpdateResponseSchema) }),
  deleteStatusParams: t.Object({ status_gid: t.String() }),
  deleteStatusQuery: t.Object({
    opt_pretty: t.Optional(t.Boolean()),
    opt_fields: t.Optional(t.Array(t.String())),
  }),
  deleteStatusResponse200: t.Object({ data: t.Optional(EmptyResponseSchema) }),
} as const

export type StatusUpdatesModel = {
  [k in keyof typeof StatusUpdatesModel]: UnwrapSchema<(typeof StatusUpdatesModel)[k]>
}
