import { Elysia } from 'elysia'
import {
  CapabilitiesEnumSchema,
  ConfigSchema,
  ErrorReportingConfigSchema,
  GenericErrorSchema,
  ValidationErrorSchema,
} from '../../components/schemas'
import { RootModel } from './model'

export const root = new Elysia()
  .model({
    CapabilitiesEnum: CapabilitiesEnumSchema,
    Config: ConfigSchema,
    ErrorReportingConfig: ErrorReportingConfigSchema,
    GenericError: GenericErrorSchema,
    ValidationError: ValidationErrorSchema,
  })
  .get('/root/config', () => { throw new Error('Not implemented') }, {
    response: { 200: 'Config', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['root'],
      description: 'Retrieve public configuration options',
      operationId: 'root_config_retrieve',
      security: [{ authentik: [] }, {}],
    },
  })
