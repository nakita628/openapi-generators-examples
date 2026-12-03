import { t, type UnwrapSchema } from 'elysia'
import { TagSchema } from '../../components/schemas'

export const ActionCreatedbclusterendpointModel = {
  GET_CreateDBClusterEndpointQuery: t.Object({
    DBClusterIdentifier: t.String(),
    DBClusterEndpointIdentifier: t.String(),
    EndpointType: t.String(),
    StaticMembers: t.Optional(t.Array(t.String())),
    ExcludedMembers: t.Optional(t.Array(t.String())),
    Tags: t.Optional(
      t.Array(t.Intersect([TagSchema, t.Unknown()]), {
        description:
          'A list of tags. For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_Tagging.html">Tagging Amazon RDS Resources</a> in the <i>Amazon RDS User Guide.</i> ',
      }),
    ),
    Action: t.Literal('CreateDBClusterEndpoint'),
    Version: t.Literal('2014-10-31'),
  }),
  GET_CreateDBClusterEndpointHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_CreateDBClusterEndpointQuery: t.Object({
    Action: t.Literal('CreateDBClusterEndpoint'),
    Version: t.Literal('2014-10-31'),
  }),
  POST_CreateDBClusterEndpointHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionCreatedbclusterendpointModel = {
  [k in keyof typeof ActionCreatedbclusterendpointModel]: UnwrapSchema<
    (typeof ActionCreatedbclusterendpointModel)[k]
  >
}
