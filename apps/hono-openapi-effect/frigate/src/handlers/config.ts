import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { AppConfigSetBodySchema, HTTPValidationErrorSchema } from '../components'

export const configHandler = new Hono()
  .get(
    '/config/schema.json',
    describeRoute({
      tags: ['App'],
      summary: 'Config Schema',
      operationId: 'config_schema_config_schema_json_get',
      responses: {
        '200': {
          description: 'Successful Response',
          content: { 'application/json': { schema: {} } },
        },
      },
      security: [],
      description: '**Access:** Public — no authentication required.',
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/config',
    describeRoute({
      tags: ['App'],
      summary: 'Config',
      operationId: 'config_config_get',
      responses: {
        '200': {
          description: 'Successful Response',
          content: { 'application/json': { schema: {} } },
        },
      },
      security: [{ frigateUserAuth: [] }],
      description: '**Access:** Any authenticated user.',
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/config/raw_paths',
    describeRoute({
      tags: ['App'],
      summary: 'Config Raw Paths',
      description:
        '**Access:** Admin role required.\n\nAdmin-only endpoint that returns camera paths and go2rtc streams without credential masking.',
      operationId: 'config_raw_paths_config_raw_paths_get',
      responses: {
        '200': {
          description: 'Successful Response',
          content: { 'application/json': { schema: {} } },
        },
      },
      security: [{ frigateAdminAuth: [] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/config/raw',
    describeRoute({
      tags: ['App'],
      summary: 'Config Raw',
      operationId: 'config_raw_config_raw_get',
      responses: {
        '200': {
          description: 'Successful Response',
          content: { 'application/json': { schema: {} } },
        },
      },
      security: [{ frigateAdminAuth: [] }],
      description: '**Access:** Admin role required.',
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/config/save',
    describeRoute({
      tags: ['App'],
      summary: 'Config Save',
      operationId: 'config_save_config_save_post',
      responses: {
        '200': {
          description: 'Successful Response',
          content: { 'application/json': { schema: {} } },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
      },
      security: [{ frigateAdminAuth: [] }],
      description: '**Access:** Admin role required.',
    }),
    validator('query', Schema.toStandardSchemaV1(Schema.Struct({ save_option: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/config/set',
    describeRoute({
      tags: ['App'],
      summary: 'Config Set',
      operationId: 'config_set_config_set_put',
      responses: {
        '200': {
          description: 'Successful Response',
          content: { 'application/json': { schema: {} } },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
      },
      security: [{ frigateAdminAuth: [] }],
      description: '**Access:** Admin role required.',
    }),
    validator('json', Schema.toStandardSchemaV1(AppConfigSetBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
