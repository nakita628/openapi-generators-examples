import { Elysia } from 'elysia'
import {
  ConfigSchema,
  ConfigOptionSchema,
  ConfigSectionSchema,
  ErrorSchema,
} from '../../components/schemas'
import { ConfigModel } from './model'

export const config = new Elysia()
  .model({
    Config: ConfigSchema,
    ConfigOption: ConfigOptionSchema,
    ConfigSection: ConfigSectionSchema,
    Error: ErrorSchema,
  })
  .get('/config', () => { throw new Error('Not implemented') }, {
    response: { 200: 'Config', 401: 'Error', 403: 'Error' },
    detail: { tags: ['Config'], summary: 'Get current configuration', operationId: 'get_config' },
  })
