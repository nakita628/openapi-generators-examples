import { t, type UnwrapSchema } from 'elysia'
import { EnterpriseBaseSchema } from '../../components/schemas'

export const ShieldInformationBarriersModel = {
  get_shield_information_barriers_idParams: t.Object({ shield_information_barrier_id: t.String() }),
  post_shield_information_barriers_change_statusBody: t.Object({
    id: t.String({ example: '1910967', description: 'The ID of the shield information barrier.' }),
    status: t.UnionEnum(['pending', 'disabled'], {
      example: 'pending',
      description: 'The desired status for the shield information barrier.',
      default: undefined,
    }),
  }),
  get_shield_information_barriersQuery: t.Object({
    marker: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ format: 'int64', maximum: 1000 })),
  }),
  post_shield_information_barriersBody: t.Object({ enterprise: EnterpriseBaseSchema }),
} as const

export type ShieldInformationBarriersModel = {
  [k in keyof typeof ShieldInformationBarriersModel]: UnwrapSchema<
    (typeof ShieldInformationBarriersModel)[k]
  >
}
