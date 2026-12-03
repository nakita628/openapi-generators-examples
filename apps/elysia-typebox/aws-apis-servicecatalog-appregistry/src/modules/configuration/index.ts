import { Elysia, t } from 'elysia'
import {
  AppRegistryConfigurationSchema,
  ConflictExceptionSchema,
  GetConfigurationResponseSchema,
  InternalServerExceptionSchema,
  TagKeyConfigSchema,
  TagQueryConfigurationSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { ConfigurationModel } from './model'

export const configuration = new Elysia()
  .model({
    AppRegistryConfiguration: AppRegistryConfigurationSchema,
    ConflictException: ConflictExceptionSchema,
    GetConfigurationResponse: GetConfigurationResponseSchema,
    InternalServerException: InternalServerExceptionSchema,
    TagKeyConfig: TagKeyConfigSchema,
    TagQueryConfiguration: TagQueryConfigurationSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .get('/configuration', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: ConfigurationModel.GetConfigurationHeaders,
    response: { 200: 'GetConfigurationResponse', 480: 'InternalServerException' },
    detail: {
      tags: [],
      description: ' Retrieves a <code>TagKey</code> configuration from an account. ',
      operationId: 'GetConfiguration',
    },
  })
  .put('/configuration', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ConfigurationModel.PutConfigurationHeaders,
    body: ConfigurationModel.PutConfigurationBody,
    response: {
      200: t.Void(),
      480: 'ConflictException',
      481: 'InternalServerException',
      482: 'ValidationException',
    },
    detail: {
      tags: [],
      description: ' Associates a <code>TagKey</code> configuration to an account. ',
      operationId: 'PutConfiguration',
    },
  })
