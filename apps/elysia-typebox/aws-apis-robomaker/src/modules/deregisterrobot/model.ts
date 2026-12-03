import { t, type UnwrapSchema } from 'elysia'

export const DeregisterrobotModel = {
  DeregisterRobotHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DeregisterRobotBody: t.Object({
    fleet: t.String({
      pattern: 'arn:.*',
      minLength: 1,
      maxLength: 1224,
      description: 'The Amazon Resource Name (ARN) of the fleet.',
    }),
    robot: t.String({
      pattern: 'arn:.*',
      minLength: 1,
      maxLength: 1224,
      description: 'The Amazon Resource Name (ARN) of the robot.',
    }),
  }),
} as const

export type DeregisterrobotModel = {
  [k in keyof typeof DeregisterrobotModel]: UnwrapSchema<(typeof DeregisterrobotModel)[k]>
}
