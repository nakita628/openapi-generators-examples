import { Elysia } from 'elysia'
import {
  GenAIProbeBodySchema,
  GenAIProviderEnumSchema,
  HTTPValidationErrorSchema,
  ValidationErrorSchema,
} from '../../components/schemas'
import { GenaiModel } from './model'

export const genai = new Elysia()
  .model({
    GenAIProbeBody: GenAIProbeBodySchema,
    GenAIProviderEnum: GenAIProviderEnumSchema,
    HTTPValidationError: HTTPValidationErrorSchema,
    ValidationError: ValidationErrorSchema,
  })
  .get('/genai/models', () => { throw new Error('Not implemented') }, {
    response: { 200: GenaiModel.genai_models_genai_models_getResponse200 },
    detail: {
      tags: ['App'],
      summary: 'List available GenAI models',
      description:
        '**Access:** Admin role required.\n\nReturns available models for each configured GenAI provider.',
      operationId: 'genai_models_genai_models_get',
      security: [{ frigateAdminAuth: [] }],
    },
  })
  .get('/genai/roles', () => { throw new Error('Not implemented') }, {
    response: { 200: GenaiModel.genai_roles_genai_roles_getResponse200 },
    detail: {
      tags: ['App'],
      summary: 'Get the model assigned to each GenAI role',
      description:
        '**Access:** Admin role required.\n\nReturns the selected model and its context size for each configured GenAI role. Reads only what the client saved when it initialized, so the provider is not queried for its model list.',
      operationId: 'genai_roles_genai_roles_get',
      security: [{ frigateAdminAuth: [] }],
    },
  })
  .post('/genai/probe', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'GenAIProbeBody',
    response: {
      200: GenaiModel.genai_probe_genai_probe_postResponse200,
      422: 'HTTPValidationError',
    },
    detail: {
      tags: ['App'],
      summary: 'Probe a GenAI provider without saving config',
      description:
        '**Access:** Admin role required.\n\nBuilds a transient client from the request body and returns its available models. Used to validate provider credentials in the UI before saving the configuration.',
      operationId: 'genai_probe_genai_probe_post',
      security: [{ frigateAdminAuth: [] }],
    },
  })
