import { t, type UnwrapSchema } from 'elysia'
import { TagSchema, UserAuthConfigSchema } from '../../components/schemas'

export const ActionCreatedbproxyModel = {
  GET_CreateDBProxyQuery: t.Object({
    DBProxyName: t.String(),
    EngineFamily: t.UnionEnum(['MYSQL', 'POSTGRESQL', 'SQLSERVER'], { default: undefined }),
    Auth: t.Array(UserAuthConfigSchema),
    RoleArn: t.String(),
    VpcSubnetIds: t.Array(t.String()),
    VpcSecurityGroupIds: t.Optional(t.Array(t.String())),
    RequireTLS: t.Optional(t.Boolean()),
    IdleClientTimeout: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    DebugLogging: t.Optional(t.Boolean()),
    Tags: t.Optional(
      t.Array(t.Intersect([TagSchema, t.Unknown()]), {
        description:
          'A list of tags. For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_Tagging.html">Tagging Amazon RDS Resources</a> in the <i>Amazon RDS User Guide.</i> ',
      }),
    ),
    Action: t.Literal('CreateDBProxy'),
    Version: t.Literal('2014-10-31'),
  }),
  GET_CreateDBProxyHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_CreateDBProxyQuery: t.Object({
    Action: t.Literal('CreateDBProxy'),
    Version: t.Literal('2014-10-31'),
  }),
  POST_CreateDBProxyHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionCreatedbproxyModel = {
  [k in keyof typeof ActionCreatedbproxyModel]: UnwrapSchema<(typeof ActionCreatedbproxyModel)[k]>
}
