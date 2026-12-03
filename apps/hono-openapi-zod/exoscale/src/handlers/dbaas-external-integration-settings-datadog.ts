import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { OperationSchema, DbaasIntegrationSettingsDatadogSchema } from '../components'

export const dbaasExternalIntegrationSettingsDatadogHandler = new Hono()
  .get(
    '/dbaas-external-integration-settings-datadog/:integration-id',
    describeRoute({
      tags: ['dbaas'],
      responses: {
        '200': {
          description: '200',
          content: {
            'application/json': {
              schema: resolver(
                z.object({ settings: DbaasIntegrationSettingsDatadogSchema.exactOptional() }),
              ),
            },
          },
        },
      },
      description: '[BETA] Get Datadog integration settings',
      summary: '',
      operationId: 'get-dbaas-external-integration-settings-datadog',
    }),
    validator('param', z.object({ 'integration-id': z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dbaas-external-integration-settings-datadog/:integration-id',
    describeRoute({
      tags: ['dbaas'],
      responses: {
        '200': {
          description: '200',
          content: { 'application/json': { schema: resolver(OperationSchema) } },
        },
      },
      description: '[BETA] Manage Datadog integration settings',
      summary: '',
      operationId: 'update-dbaas-external-integration-settings-datadog',
    }),
    validator('param', z.object({ 'integration-id': z.uuid() })),
    validator(
      'json',
      z.object({ settings: DbaasIntegrationSettingsDatadogSchema.exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
