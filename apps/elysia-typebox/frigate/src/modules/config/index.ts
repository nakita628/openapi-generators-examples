import { Elysia } from 'elysia'
import {
  AppConfigSetBodySchema,
  HTTPValidationErrorSchema,
  ValidationErrorSchema,
} from '../../components/schemas'
import { ConfigModel } from './model'

export const config = new Elysia()
  .model({
    AppConfigSetBody: AppConfigSetBodySchema,
    HTTPValidationError: HTTPValidationErrorSchema,
    ValidationError: ValidationErrorSchema,
  })
  .get('/config/schema.json', () => { throw new Error('Not implemented') }, {
    response: { 200: ConfigModel.config_schema_config_schema_json_getResponse200 },
    detail: {
      tags: ['App'],
      summary: 'Config Schema',
      description: '**Access:** Public — no authentication required.',
      operationId: 'config_schema_config_schema_json_get',
    },
  })
  .get('/config', () => { throw new Error('Not implemented') }, {
    response: { 200: ConfigModel.config_config_getResponse200 },
    detail: {
      tags: ['App'],
      summary: 'Config',
      description: '**Access:** Any authenticated user.',
      operationId: 'config_config_get',
      security: [{ frigateUserAuth: [] }],
    },
  })
  .get('/config/raw_paths', () => { throw new Error('Not implemented') }, {
    response: { 200: ConfigModel.config_raw_paths_config_raw_paths_getResponse200 },
    detail: {
      tags: ['App'],
      summary: 'Config Raw Paths',
      description:
        '**Access:** Admin role required.\n\nAdmin-only endpoint that returns camera paths and go2rtc streams without credential masking.',
      operationId: 'config_raw_paths_config_raw_paths_get',
      security: [{ frigateAdminAuth: [] }],
    },
  })
  .get('/config/raw', () => { throw new Error('Not implemented') }, {
    response: { 200: ConfigModel.config_raw_config_raw_getResponse200 },
    detail: {
      tags: ['App'],
      summary: 'Config Raw',
      description: '**Access:** Admin role required.',
      operationId: 'config_raw_config_raw_get',
      security: [{ frigateAdminAuth: [] }],
    },
  })
  .post('/config/save', ({ query }) => { throw new Error('Not implemented') }, {
    query: ConfigModel.config_save_config_save_postQuery,
    response: {
      200: ConfigModel.config_save_config_save_postResponse200,
      422: 'HTTPValidationError',
    },
    detail: {
      tags: ['App'],
      summary: 'Config Save',
      description: '**Access:** Admin role required.',
      operationId: 'config_save_config_save_post',
      security: [{ frigateAdminAuth: [] }],
    },
  })
  .put('/config/set', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'AppConfigSetBody',
    response: { 200: ConfigModel.config_set_config_set_putResponse200, 422: 'HTTPValidationError' },
    detail: {
      tags: ['App'],
      summary: 'Config Set',
      description: '**Access:** Admin role required.',
      operationId: 'config_set_config_set_put',
      security: [{ frigateAdminAuth: [] }],
    },
  })
