import { t, type UnwrapSchema } from 'elysia'
import { AgentResponseSchema } from '../../components/schemas'

export const AgentsModel = {
  getAgentParams: t.Object({ agent_gid: t.String() }),
  getAgentQuery: t.Object({
    opt_pretty: t.Optional(t.Boolean()),
    opt_fields: t.Optional(
      t.Array(
        t.UnionEnum(
          [
            'behavior_guidance',
            'description',
            'name',
            'photo',
            'photo.image_1024x1024',
            'photo.image_128x128',
            'photo.image_21x21',
            'photo.image_27x27',
            'photo.image_36x36',
            'photo.image_60x60',
            'resource_subtype',
            'workspace',
          ],
          { default: undefined },
        ),
      ),
    ),
  }),
  getAgentResponse200: t.Object({ data: t.Optional(AgentResponseSchema) }),
} as const

export type AgentsModel = { [k in keyof typeof AgentsModel]: UnwrapSchema<(typeof AgentsModel)[k]> }
