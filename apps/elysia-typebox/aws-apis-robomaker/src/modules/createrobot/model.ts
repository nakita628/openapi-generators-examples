import { t, type UnwrapSchema } from 'elysia'
import { TagValueSchema } from '../../components/schemas'

export const CreaterobotModel = {
  CreateRobotHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateRobotBody: t.Object({
    name: t.String({
      pattern: '[a-zA-Z0-9_\\-]*',
      minLength: 1,
      maxLength: 255,
      description: 'The name for the robot.',
    }),
    architecture: t.UnionEnum(['X86_64', 'ARM64', 'ARMHF'], {
      description: 'The target architecture of the robot.',
      default: undefined,
    }),
    greengrassGroupId: t.String({
      pattern: '.*',
      minLength: 1,
      maxLength: 1224,
      description: 'The Greengrass group id.',
    }),
    tags: t.Optional(
      t.Record(t.String(), TagValueSchema, {
        minProperties: 0,
        maxProperties: 50,
        description: 'A map that contains tag keys and tag values that are attached to the robot.',
      }),
    ),
  }),
} as const

export type CreaterobotModel = {
  [k in keyof typeof CreaterobotModel]: UnwrapSchema<(typeof CreaterobotModel)[k]>
}
