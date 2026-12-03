import { t, type UnwrapSchema } from 'elysia'
import { TagSchema } from '../../components/schemas'

export const ActionCreatebluegreendeploymentModel = {
  GET_CreateBlueGreenDeploymentQuery: t.Object({
    BlueGreenDeploymentName: t.String({
      pattern: '[a-zA-Z][a-zA-Z0-9]*(-[a-zA-Z0-9]+)*',
      minLength: 1,
      maxLength: 60,
    }),
    Source: t.String({ pattern: '^arn:[A-Za-z][0-9A-Za-z-:._]*', minLength: 1, maxLength: 2048 }),
    TargetEngineVersion: t.Optional(
      t.String({ pattern: '[0-9A-Za-z-_.]+', minLength: 1, maxLength: 64 }),
    ),
    TargetDBParameterGroupName: t.Optional(
      t.String({
        pattern: '[A-Za-z](?!.*--)[0-9A-Za-z-]*[^-]|^default(?!.*--)(?!.*\\.\\.)[0-9A-Za-z-.]*[^-]',
        minLength: 1,
        maxLength: 255,
      }),
    ),
    TargetDBClusterParameterGroupName: t.Optional(
      t.String({
        pattern: '[A-Za-z](?!.*--)[0-9A-Za-z-]*[^-]|^default(?!.*--)(?!.*\\.\\.)[0-9A-Za-z-.]*[^-]',
        minLength: 1,
        maxLength: 255,
      }),
    ),
    Tags: t.Optional(
      t.Array(t.Intersect([TagSchema, t.Unknown()]), {
        description:
          'A list of tags. For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_Tagging.html">Tagging Amazon RDS Resources</a> in the <i>Amazon RDS User Guide.</i> ',
      }),
    ),
    Action: t.Literal('CreateBlueGreenDeployment'),
    Version: t.Literal('2014-10-31'),
  }),
  GET_CreateBlueGreenDeploymentHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_CreateBlueGreenDeploymentQuery: t.Object({
    Action: t.Literal('CreateBlueGreenDeployment'),
    Version: t.Literal('2014-10-31'),
  }),
  POST_CreateBlueGreenDeploymentHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionCreatebluegreendeploymentModel = {
  [k in keyof typeof ActionCreatebluegreendeploymentModel]: UnwrapSchema<
    (typeof ActionCreatebluegreendeploymentModel)[k]
  >
}
