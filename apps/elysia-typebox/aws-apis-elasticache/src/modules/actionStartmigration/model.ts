import { t, type UnwrapSchema } from 'elysia'
import { CustomerNodeEndpointSchema } from '../../components/schemas'

export const ActionStartmigrationModel = {
  GET_StartMigrationQuery: t.Object({
    ReplicationGroupId: t.String(),
    CustomerNodeEndpointList: t.Array(CustomerNodeEndpointSchema),
    Action: t.Literal('StartMigration'),
    Version: t.Literal('2015-02-02'),
  }),
  GET_StartMigrationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_StartMigrationQuery: t.Object({
    Action: t.Literal('StartMigration'),
    Version: t.Literal('2015-02-02'),
  }),
  POST_StartMigrationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionStartmigrationModel = {
  [k in keyof typeof ActionStartmigrationModel]: UnwrapSchema<(typeof ActionStartmigrationModel)[k]>
}
