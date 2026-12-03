import { t, type UnwrapSchema } from 'elysia'
import { ShieldInformationBarrierSchema } from '../../components/schemas'

export const ShieldInformationBarriersModel = {
  get_shield_information_barriersQuery: t.Object({
    marker: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ format: 'int64', maximum: 1000 })),
  }),
  get_shield_information_barriersResponse200: t.Object({
    entries: t.Optional(t.Array(ShieldInformationBarrierSchema)),
    limit: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 1000,
        description:
          'The limit that was used for these entries.\nThis will be the same as the\n`limit` query parameter unless that\nvalue exceeded the maximum value\nallowed. The maximum value varies by API.',
      }),
    ),
    next_marker: t.Optional(
      t.String({
        example: 'JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVii',
        description: 'The marker for the start of the next page of results.',
      }),
    ),
  }),
  post_shield_information_barriers_change_statusBody: t.Object({
    id: t.String({ example: '1910967', description: 'The ID of the shield information barrier.' }),
    status: t.UnionEnum(['pending', 'disabled'], {
      example: 'pending',
      description: 'The desired status for the shield information barrier.',
      default: undefined,
    }),
  }),
  get_shield_information_barriers_idParams: t.Object({ shield_information_barrier_id: t.String() }),
} as const

export type ShieldInformationBarriersModel = {
  [k in keyof typeof ShieldInformationBarriersModel]: UnwrapSchema<
    (typeof ShieldInformationBarriersModel)[k]
  >
}
