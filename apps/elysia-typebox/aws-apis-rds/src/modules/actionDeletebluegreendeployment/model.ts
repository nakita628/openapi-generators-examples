import { t, type UnwrapSchema } from 'elysia'

export const ActionDeletebluegreendeploymentModel = {
  GET_DeleteBlueGreenDeploymentQuery: t.Object({
    BlueGreenDeploymentIdentifier: t.String({
      pattern: '[A-Za-z][0-9A-Za-z-:._]*',
      minLength: 1,
      maxLength: 255,
    }),
    DeleteTarget: t.Optional(t.Boolean()),
    Action: t.Literal('DeleteBlueGreenDeployment'),
    Version: t.Literal('2014-10-31'),
  }),
  GET_DeleteBlueGreenDeploymentHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DeleteBlueGreenDeploymentQuery: t.Object({
    Action: t.Literal('DeleteBlueGreenDeployment'),
    Version: t.Literal('2014-10-31'),
  }),
  POST_DeleteBlueGreenDeploymentHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDeletebluegreendeploymentModel = {
  [k in keyof typeof ActionDeletebluegreendeploymentModel]: UnwrapSchema<
    (typeof ActionDeletebluegreendeploymentModel)[k]
  >
}
