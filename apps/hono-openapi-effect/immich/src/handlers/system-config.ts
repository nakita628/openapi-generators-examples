import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { AdminConfigDtoSchema, SystemConfigTemplateStorageOptionDtoSchema } from '../components'

export const systemConfigHandler = new Hono()
  .get(
    '/system-config',
    describeRoute({
      deprecated: true,
      description: 'Retrieve the current system configuration.',
      operationId: 'getConfig',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AdminConfigDtoSchema)),
            },
          },
          description: '',
        },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Get system configuration',
      tags: ['System config', 'Deprecated'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/system-config',
    describeRoute({
      deprecated: true,
      description: 'Update the system configuration with a new system configuration.',
      operationId: 'updateConfig',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AdminConfigDtoSchema)),
            },
          },
          description: '',
        },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Update system configuration',
      tags: ['System config', 'Deprecated'],
    }),
    validator('json', Schema.toStandardSchemaV1(AdminConfigDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/system-config/defaults',
    describeRoute({
      deprecated: true,
      description: 'Retrieve the default values for the system configuration.',
      operationId: 'getConfigDefaults',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AdminConfigDtoSchema)),
            },
          },
          description: '',
        },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Get system configuration defaults',
      tags: ['System config', 'Deprecated'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/system-config/storage-template-options',
    describeRoute({
      deprecated: true,
      description: 'Retrieve exemplary storage template options.',
      operationId: 'getStorageTemplateOptions',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(SystemConfigTemplateStorageOptionDtoSchema),
              ),
            },
          },
          description: '',
        },
      },
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
      summary: 'Get storage template options',
      tags: ['System config', 'Deprecated'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
