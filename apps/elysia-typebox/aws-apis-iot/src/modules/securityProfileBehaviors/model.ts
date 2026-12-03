import { t, type UnwrapSchema } from 'elysia'
import { BehaviorSchema } from '../../components/schemas'

export const SecurityProfileBehaviorsModel = {
  ValidateSecurityProfileBehaviorsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ValidateSecurityProfileBehaviorsBody: t.Object({
    behaviors: t.Array(BehaviorSchema, {
      maxItems: 100,
      description:
        'Specifies the behaviors that, when violated by a device (thing), cause an alert.',
    }),
  }),
} as const

export type SecurityProfileBehaviorsModel = {
  [k in keyof typeof SecurityProfileBehaviorsModel]: UnwrapSchema<
    (typeof SecurityProfileBehaviorsModel)[k]
  >
}
