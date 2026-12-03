import { Elysia } from 'elysia'
import {
  BaseProviderSchema,
  NangoActionFunctionSchema,
  NangoSyncFunctionSchema,
  ProviderSchema,
  ProviderOAuth1Schema,
  ProviderOAuth2Schema,
  ProviderTemplateFunctionSchema,
  ProviderTemplateToolFunctionSchema,
  SimplifiedJSONSchemaSchema,
  StdErrorSchema,
  TokenUrlObjectSchema,
} from '../../components/schemas'
import { ProvidersModel } from './model'

export const providers = new Elysia()
  .model({
    BaseProvider: BaseProviderSchema,
    NangoActionFunction: NangoActionFunctionSchema,
    NangoSyncFunction: NangoSyncFunctionSchema,
    Provider: ProviderSchema,
    ProviderOAuth1: ProviderOAuth1Schema,
    ProviderOAuth2: ProviderOAuth2Schema,
    ProviderTemplateFunction: ProviderTemplateFunctionSchema,
    ProviderTemplateToolFunction: ProviderTemplateToolFunctionSchema,
    SimplifiedJSONSchema: SimplifiedJSONSchemaSchema,
    StdError: StdErrorSchema,
    TokenUrlObject: TokenUrlObjectSchema,
  })
  .get('/providers', () => { throw new Error('Not implemented') }, {
    response: { 200: ProvidersModel.getProvidersResponse200, 400: 'StdError', 401: 'StdError' },
    detail: {
      tags: [],
      summary: 'List all providers',
      description: 'Returns a list of all available providers',
      operationId: 'getProviders',
    },
  })
  .get('/providers/:provider', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.getProvidersByProviderParams,
    response: {
      200: ProvidersModel.getProvidersByProviderResponse200,
      400: 'StdError',
      401: 'StdError',
      404: 'StdError',
    },
    detail: {
      tags: [],
      summary: 'Get a provider',
      description: 'Returns a specific provider',
      operationId: 'getProvidersByProvider',
    },
  })
  .get('/providers/:provider/templates', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProvidersModel.getProvidersByProviderTemplatesParams,
    response: {
      200: ProvidersModel.getProvidersByProviderTemplatesResponse200,
      400: 'StdError',
      401: 'StdError',
    },
    detail: {
      tags: [],
      summary: 'List provider templates',
      description:
        'Returns the template functions available in the catalog for a provider. Requires a valid API key (no specific scope).',
      operationId: 'getProvidersByProviderTemplates',
    },
  })
