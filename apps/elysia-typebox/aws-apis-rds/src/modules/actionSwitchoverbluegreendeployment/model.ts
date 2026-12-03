import { t, type UnwrapSchema } from 'elysia'

export const ActionSwitchoverbluegreendeploymentModel = {
  GET_SwitchoverBlueGreenDeploymentQuery: t.Object({
    BlueGreenDeploymentIdentifier: t.String({
      pattern: '[A-Za-z][0-9A-Za-z-:._]*',
      minLength: 1,
      maxLength: 255,
    }),
    SwitchoverTimeout: t.Optional(t.Integer({ minimum: 30, maximum: 9007199254740991 })),
    Action: t.Literal('SwitchoverBlueGreenDeployment'),
    Version: t.Literal('2014-10-31'),
  }),
  GET_SwitchoverBlueGreenDeploymentHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_SwitchoverBlueGreenDeploymentQuery: t.Object({
    Action: t.Literal('SwitchoverBlueGreenDeployment'),
    Version: t.Literal('2014-10-31'),
  }),
  POST_SwitchoverBlueGreenDeploymentHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionSwitchoverbluegreendeploymentModel = {
  [k in keyof typeof ActionSwitchoverbluegreendeploymentModel]: UnwrapSchema<
    (typeof ActionSwitchoverbluegreendeploymentModel)[k]
  >
}
