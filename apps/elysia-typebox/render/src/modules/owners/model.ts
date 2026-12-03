import { t, type UnwrapSchema } from 'elysia'
import {
  AuditLogWithCursorSchema,
  OwnerWithCursorSchema,
  TeamMemberRoleSchema,
} from '../../components/schemas'

export const OwnersModel = {
  removeWorkspaceMemberParams: t.Object({
    ownerId: t.String(),
    userId: t.String({ pattern: '^usr-[0-9a-v]{20}$', example: 'usr-5k6m7n8p9q0r1s2t3u4v' }),
  }),
  updateWorkspaceMemberParams: t.Object({
    ownerId: t.String(),
    userId: t.String({ pattern: '^usr-[0-9a-v]{20}$', example: 'usr-5k6m7n8p9q0r1s2t3u4v' }),
  }),
  updateWorkspaceMemberBody: t.Object({ role: TeamMemberRoleSchema }),
  listOwnersQuery: t.Object({
    name: t.Optional(t.Array(t.String())),
    email: t.Optional(t.Array(t.String())),
    cursor: t.Optional(t.String()),
    limit: t.Optional(
      t.Integer({ minimum: 1, maximum: 100, description: 'Defaults to 20', default: 20 }),
    ),
  }),
  listOwnersResponse200: t.Array(OwnerWithCursorSchema),
  retrieveOwnerParams: t.Object({ ownerId: t.String() }),
  retrieveOwnerMembersParams: t.Object({ ownerId: t.String() }),
  listOwnerAuditLogsParams: t.Object({ ownerId: t.String() }),
  listOwnerAuditLogsQuery: t.Object({
    startTime: t.Optional(t.Date({ example: '2023-01-01T00:00:00Z' })),
    endTime: t.Optional(t.Date({ example: '2023-12-31T23:59:59Z' })),
    cursor: t.Optional(t.String()),
    limit: t.Optional(
      t.Integer({ minimum: 1, maximum: 1000, description: 'Defaults to 20', default: 20 }),
    ),
  }),
  listOwnerAuditLogsResponse200: t.Array(AuditLogWithCursorSchema),
} as const

export type OwnersModel = { [k in keyof typeof OwnersModel]: UnwrapSchema<(typeof OwnersModel)[k]> }
