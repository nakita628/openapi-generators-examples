import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AiAgentAllowedEntitySchema,
  AiMultipleAgentResponseSchema,
  AiSingleAgentResponseFullSchema,
  AiStudioAgentAskSchema,
  AiStudioAgentExtractSchema,
  AiStudioAgentTextGenSchema,
  CreateAiAgentSchema,
} from '../components'

const t = initTRPC.create()

export const aiAgentsRouter = t.router({
  getAiAgents: t.procedure
    .input(
      type({
        'mode?': 'string[]',
        'fields?': 'string[]',
        'agent_state?': 'string[]',
        'include_box_default?': 'boolean',
        'marker?': 'string',
        'limit?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
      }),
    )
    .output(AiMultipleAgentResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAiAgents: t.procedure
    .input(CreateAiAgentSchema)
    .output(AiSingleAgentResponseFullSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAiAgentsAgentId: t.procedure
    .input(type({ agent_id: 'string', 'fields?': 'string[]' }))
    .output(AiSingleAgentResponseFullSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAiAgentsAgentId: t.procedure
    .input(
      type({
        agent_id: 'string',
        type: type("'ai_agent'").describe('The type of agent used to handle queries.'),
        name: type('string').describe('The name of the AI Agent.'),
        access_state: type('string').describe(
          'The state of the AI Agent. Possible values are: `enabled`, `disabled`, and `enabled_for_selected_users`.',
        ),
        'icon_reference?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe(
            'The icon reference of the AI Agent. It should have format of the URL `https://cdn01.boxcdn.net/app-assets/aistudio/avatars/<file_name>`\nwhere possible values of `file_name` are: `logo_boxAi.png`,`logo_stamp.png`,`logo_legal.png`,`logo_finance.png`,`logo_config.png`,`logo_handshake.png`,`logo_analytics.png`,`logo_classification.png`.',
          ),
        'allowed_entities?': type(AiAgentAllowedEntitySchema)
          .array()
          .describe('List of allowed users or groups.'),
        'ask?': AiStudioAgentAskSchema,
        'text_gen?': AiStudioAgentTextGenSchema,
        'extract?': AiStudioAgentExtractSchema,
      }),
    )
    .output(AiSingleAgentResponseFullSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAiAgentsAgentId: t.procedure.input(type({ agent_id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
