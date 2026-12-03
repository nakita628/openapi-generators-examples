import { Elysia } from 'elysia'
import {
  ConfigSchema,
  HTTPValidationErrorSchema,
  ValidationErrorSchema,
} from '../../components/schemas'
import { ConfigModel } from './model'

export const config = new Elysia()
  .model({
    Config: ConfigSchema,
    HTTPValidationError: HTTPValidationErrorSchema,
    ValidationError: ValidationErrorSchema,
  })
  .get('/config', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: ConfigModel.config_config_getHeaders,
    response: { 200: 'Config', 422: 'HTTPValidationError' },
    detail: { tags: [], summary: 'Config', operationId: 'config_config_get' },
  })
