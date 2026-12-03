import { t, type UnwrapSchema } from 'elysia'
import { OpenFlowSchema } from '../../components/schemas'

export const FlowsModel = {
  listHubFlowsResponse200: t.Object({
    flows: t.Optional(
      t.Array(
        t.Object({
          id: t.Number(),
          flow_id: t.Number(),
          summary: t.String(),
          apps: t.Array(t.String()),
          approved: t.Boolean(),
          votes: t.Number(),
        }),
      ),
    ),
  }),
  getHubFlowByIdParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  getHubFlowByIdResponse200: t.Object({ flow: t.Optional(OpenFlowSchema) }),
} as const

export type FlowsModel = { [k in keyof typeof FlowsModel]: UnwrapSchema<(typeof FlowsModel)[k]> }
