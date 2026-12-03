import { t, type UnwrapSchema } from 'elysia'
import { TagSchema } from '../../components/schemas'

export const ActionCreatedbparametergroupModel = {
  GET_CreateDBParameterGroupQuery: t.Object({
    DBParameterGroupName: t.String(),
    DBParameterGroupFamily: t.String(),
    Description: t.String(),
    Tags: t.Optional(
      t.Array(t.Intersect([TagSchema, t.Unknown()]), {
        description:
          'A list of tags. For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_Tagging.html">Tagging Amazon RDS Resources</a> in the <i>Amazon RDS User Guide.</i> ',
      }),
    ),
    Action: t.Literal('CreateDBParameterGroup'),
    Version: t.Literal('2014-10-31'),
  }),
  GET_CreateDBParameterGroupHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_CreateDBParameterGroupQuery: t.Object({
    Action: t.Literal('CreateDBParameterGroup'),
    Version: t.Literal('2014-10-31'),
  }),
  POST_CreateDBParameterGroupHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionCreatedbparametergroupModel = {
  [k in keyof typeof ActionCreatedbparametergroupModel]: UnwrapSchema<
    (typeof ActionCreatedbparametergroupModel)[k]
  >
}
