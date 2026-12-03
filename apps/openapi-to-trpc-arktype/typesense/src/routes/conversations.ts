import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ConversationModelCreateSchemaSchema, ConversationModelSchemaSchema } from '../components'

const t = initTRPC.create()

export const conversationsRouter = t.router({
  getConversationsModels: t.procedure
    .output(type(ConversationModelSchemaSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConversationsModels: t.procedure
    .input(ConversationModelCreateSchemaSchema)
    .output(ConversationModelSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConversationsModelsModelId: t.procedure
    .input(type({ modelId: 'string' }))
    .output(ConversationModelSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putConversationsModelsModelId: t.procedure
    .input(
      type({
        modelId: 'string',
        'id?': type('string').describe(
          'An explicit id for the model, otherwise the API will return a response with an auto-generated conversation model id.',
        ),
        'model_name?': type('string').describe(
          'Name of the LLM model offered by OpenAI, Cloudflare or vLLM',
        ),
        'api_key?': type('string').describe("The LLM service's API Key"),
        'history_collection?': type('string').describe(
          'Typesense collection that stores the historical conversations',
        ),
        'account_id?': type('string').describe(
          "LLM service's account ID (only applicable for Cloudflare)",
        ),
        'system_prompt?': type('string').describe(
          'The system prompt that contains special instructions to the LLM',
        ),
        'ttl?': type('number.integer').describe(
          'Time interval in seconds after which the messages would be deleted. Default: 86400 (24 hours)\n',
        ),
        'max_bytes?': type('number.integer').describe(
          "The maximum number of bytes to send to the LLM in every API call. Consult the LLM's documentation on the number of bytes supported in the context window.\n",
        ),
        'vllm_url?': type('string').describe('URL of vLLM service'),
        'openai_url?': type('string').describe(
          'Base URL of an OpenAI-compatible service, for `openai/` models. Default: `https://api.openai.com`.',
        ),
        'openai_path?': type('string').describe(
          'Path of the chat completions endpoint under `openai_url`. Default: `/v1/chat/completions`.',
        ),
        'url?': type('string').describe(
          'Endpoint URL of the Azure OpenAI deployment. Required for `azure/` models.',
        ),
      }),
    )
    .output(ConversationModelSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteConversationsModelsModelId: t.procedure
    .input(type({ modelId: 'string' }))
    .output(ConversationModelSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
