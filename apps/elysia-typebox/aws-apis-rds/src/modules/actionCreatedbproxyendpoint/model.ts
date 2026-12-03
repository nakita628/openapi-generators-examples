import { t, type UnwrapSchema } from 'elysia'
import { TagSchema } from '../../components/schemas'

export const ActionCreatedbproxyendpointModel = {
  GET_CreateDBProxyEndpointQuery: t.Object({
    DBProxyName: t.String({
      pattern: '[a-zA-Z][a-zA-Z0-9]*(-[a-zA-Z0-9]+)*',
      minLength: 1,
      maxLength: 63,
    }),
    DBProxyEndpointName: t.String({
      pattern: '[a-zA-Z][a-zA-Z0-9]*(-[a-zA-Z0-9]+)*',
      minLength: 1,
      maxLength: 63,
    }),
    VpcSubnetIds: t.Array(t.String()),
    VpcSecurityGroupIds: t.Optional(t.Array(t.String())),
    TargetRole: t.Optional(t.UnionEnum(['READ_WRITE', 'READ_ONLY'], { default: undefined })),
    Tags: t.Optional(
      t.Array(t.Intersect([TagSchema, t.Unknown()]), {
        description:
          'A list of tags. For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_Tagging.html">Tagging Amazon RDS Resources</a> in the <i>Amazon RDS User Guide.</i> ',
      }),
    ),
    Action: t.Literal('CreateDBProxyEndpoint'),
    Version: t.Literal('2014-10-31'),
  }),
  GET_CreateDBProxyEndpointHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_CreateDBProxyEndpointQuery: t.Object({
    Action: t.Literal('CreateDBProxyEndpoint'),
    Version: t.Literal('2014-10-31'),
  }),
  POST_CreateDBProxyEndpointHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionCreatedbproxyendpointModel = {
  [k in keyof typeof ActionCreatedbproxyendpointModel]: UnwrapSchema<
    (typeof ActionCreatedbproxyendpointModel)[k]
  >
}
