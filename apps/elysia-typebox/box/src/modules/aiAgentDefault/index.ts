import { Elysia } from 'elysia'
import {
  AiAgentSchema,
  AiAgentAskSchema,
  AiAgentBasicGenToolSchema,
  AiAgentBasicTextToolSchema,
  AiAgentBasicTextToolBaseSchema,
  AiAgentBasicTextToolTextGenSchema,
  AiAgentExtractSchema,
  AiAgentExtractStructuredSchema,
  AiAgentLongTextToolSchema,
  AiAgentLongTextToolTextGenSchema,
  AiAgentSpreadsheetToolSchema,
  AiAgentTextGenSchema,
  AiLlmEndpointParamsSchema,
  AiLlmEndpointParamsAWSSchema,
  AiLlmEndpointParamsGoogleSchema,
  AiLlmEndpointParamsIBMSchema,
  AiLlmEndpointParamsOpenAiSchema,
  ClientErrorSchema,
} from '../../components/schemas'
import { AiAgentDefaultModel } from './model'

export const aiAgentDefault = new Elysia()
  .model({
    AiAgent: AiAgentSchema,
    AiAgentAsk: AiAgentAskSchema,
    AiAgentBasicGenTool: AiAgentBasicGenToolSchema,
    AiAgentBasicTextTool: AiAgentBasicTextToolSchema,
    AiAgentBasicTextToolBase: AiAgentBasicTextToolBaseSchema,
    AiAgentBasicTextToolTextGen: AiAgentBasicTextToolTextGenSchema,
    AiAgentExtract: AiAgentExtractSchema,
    AiAgentExtractStructured: AiAgentExtractStructuredSchema,
    AiAgentLongTextTool: AiAgentLongTextToolSchema,
    AiAgentLongTextToolTextGen: AiAgentLongTextToolTextGenSchema,
    AiAgentSpreadsheetTool: AiAgentSpreadsheetToolSchema,
    AiAgentTextGen: AiAgentTextGenSchema,
    AiLlmEndpointParams: AiLlmEndpointParamsSchema,
    AiLlmEndpointParamsAWS: AiLlmEndpointParamsAWSSchema,
    AiLlmEndpointParamsGoogle: AiLlmEndpointParamsGoogleSchema,
    AiLlmEndpointParamsIBM: AiLlmEndpointParamsIBMSchema,
    AiLlmEndpointParamsOpenAi: AiLlmEndpointParamsOpenAiSchema,
    ClientError: ClientErrorSchema,
  })
  .get('/ai_agent_default', ({ query }) => { throw new Error('Not implemented') }, {
    query: AiAgentDefaultModel.get_ai_agent_defaultQuery,
    response: { 200: 'AiAgent', 500: 'ClientError', default: 'ClientError' },
    detail: {
      tags: ['AI'],
      summary: 'Get AI agent default configuration',
      description: 'Get the AI agent default config.',
      operationId: 'get_ai_agent_default',
    },
  })
