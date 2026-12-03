import { t, type UnwrapSchema } from 'elysia'
import { ChangeServerLifeCycleStateSourceServerLifecycleStateSchema } from '../../components/schemas'

export const ChangeserverlifecyclestateModel = {
  ChangeServerLifeCycleStateHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ChangeServerLifeCycleStateBody: t.Object({
    lifeCycle: t.Object(
      {
        state: t.Optional(
          t.Intersect([ChangeServerLifeCycleStateSourceServerLifecycleStateSchema, t.Unknown()]),
        ),
      },
      { description: 'The request to change the source server migration lifecycle state.' },
    ),
    sourceServerID: t.String({
      pattern: '^s-[0-9a-zA-Z]{17}$',
      minLength: 19,
      maxLength: 19,
      description:
        'The request to change the source server migration lifecycle state by source server ID.',
    }),
  }),
} as const

export type ChangeserverlifecyclestateModel = {
  [k in keyof typeof ChangeserverlifecyclestateModel]: UnwrapSchema<
    (typeof ChangeserverlifecyclestateModel)[k]
  >
}
