import { t, type UnwrapSchema } from 'elysia'
import { TagSchema } from '../../components/schemas'

export const ActionCopydbparametergroupModel = {
  GET_CopyDBParameterGroupQuery: t.Object({
    SourceDBParameterGroupIdentifier: t.String(),
    TargetDBParameterGroupIdentifier: t.String(),
    TargetDBParameterGroupDescription: t.String(),
    Tags: t.Optional(
      t.Array(t.Intersect([TagSchema, t.Unknown()]), {
        description:
          'A list of tags. For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_Tagging.html">Tagging Amazon RDS Resources</a> in the <i>Amazon RDS User Guide.</i> ',
      }),
    ),
    Action: t.Literal('CopyDBParameterGroup'),
    Version: t.Literal('2014-10-31'),
  }),
  GET_CopyDBParameterGroupHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_CopyDBParameterGroupQuery: t.Object({
    Action: t.Literal('CopyDBParameterGroup'),
    Version: t.Literal('2014-10-31'),
  }),
  POST_CopyDBParameterGroupHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionCopydbparametergroupModel = {
  [k in keyof typeof ActionCopydbparametergroupModel]: UnwrapSchema<
    (typeof ActionCopydbparametergroupModel)[k]
  >
}
