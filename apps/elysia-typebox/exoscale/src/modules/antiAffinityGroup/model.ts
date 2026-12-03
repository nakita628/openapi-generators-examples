import { t, type UnwrapSchema } from 'elysia'
import { AntiAffinityGroupSchema } from '../../components/schemas'

export const AntiAffinityGroupModel = {
  listAntiAffinityGroupsResponse200: t.Object({
    'anti-affinity-groups': t.Optional(t.Array(AntiAffinityGroupSchema)),
  }),
  createAntiAffinityGroupBody: t.Object({
    name: t.String({ minLength: 1, maxLength: 255, description: 'Anti-affinity Group name' }),
    description: t.Optional(
      t.String({ maxLength: 255, description: 'Anti-affinity Group description' }),
    ),
  }),
  getAntiAffinityGroupParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  deleteAntiAffinityGroupParams: t.Object({ id: t.String({ format: 'uuid' }) }),
} as const

export type AntiAffinityGroupModel = {
  [k in keyof typeof AntiAffinityGroupModel]: UnwrapSchema<(typeof AntiAffinityGroupModel)[k]>
}
