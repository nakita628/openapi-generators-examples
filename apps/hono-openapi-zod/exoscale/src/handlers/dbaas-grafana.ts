import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  JsonSchemaGrafanaSchema,
  DbaasUserPasswordSchema,
  OperationSchema,
  DbaasServiceNameSchema,
  DbaasUserGrafanaSecretsSchema,
  DbaasServiceGrafanaSchema,
  DbaasUserUsernameSchema,
} from '../components'

export const dbaasGrafanaHandler = new Hono()
  .put(
    '/dbaas-grafana/:name/maintenance/start',
    describeRoute({
      tags: ['dbaas'],
      responses: {
        '200': {
          description: '200',
          content: { 'application/json': { schema: resolver(OperationSchema) } },
        },
      },
      description: null,
      summary: 'Initiate Grafana maintenance update',
      operationId: 'start-dbaas-grafana-maintenance',
    }),
    validator('param', z.object({ name: DbaasServiceNameSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dbaas-grafana/:service-name/user/:username/password/reveal',
    describeRoute({
      tags: ['dbaas'],
      responses: {
        '200': {
          description: '200',
          content: { 'application/json': { schema: resolver(DbaasUserGrafanaSecretsSchema) } },
        },
      },
      description: null,
      summary: 'Reveal the secrets of a DBaaS Grafana user',
      operationId: 'reveal-dbaas-grafana-user-password',
    }),
    validator(
      'param',
      z.object({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dbaas-grafana/:service-name/user/:username/password/reset',
    describeRoute({
      tags: ['dbaas'],
      responses: {
        '200': {
          description: '200',
          content: { 'application/json': { schema: resolver(OperationSchema) } },
        },
      },
      description: 'If no password is provided one will be generated automatically.',
      summary: 'Reset the credentials of a DBaaS Grafana user',
      operationId: 'reset-dbaas-grafana-user-password',
    }),
    validator(
      'param',
      z.object({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }),
    ),
    validator(
      'json',
      z.object({
        password: DbaasUserPasswordSchema.meta({ description: 'New password' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dbaas-grafana/:name',
    describeRoute({
      tags: ['dbaas'],
      responses: {
        '200': {
          description: '200',
          content: { 'application/json': { schema: resolver(DbaasServiceGrafanaSchema) } },
        },
      },
      description: null,
      summary: 'Get a DBaaS Grafana service',
      operationId: 'get-dbaas-service-grafana',
    }),
    validator('param', z.object({ name: DbaasServiceNameSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dbaas-grafana/:name',
    describeRoute({
      tags: ['dbaas'],
      responses: {
        '200': {
          description: '200',
          content: { 'application/json': { schema: resolver(OperationSchema) } },
        },
      },
      description: null,
      summary: 'Update a DBaaS Grafana service',
      operationId: 'update-dbaas-service-grafana',
    }),
    validator('param', z.object({ name: DbaasServiceNameSchema })),
    validator(
      'json',
      z.object({
        maintenance: z
          .object({
            dow: z
              .enum([
                'saturday',
                'tuesday',
                'never',
                'wednesday',
                'sunday',
                'friday',
                'monday',
                'thursday',
              ])
              .meta({ description: 'Day of week for installing updates' }),
            time: z.string().length(8).meta({ description: 'Time for installing updates, UTC' }),
          })
          .meta({ description: 'Automatic maintenance settings' })
          .exactOptional(),
        plan: z.string().min(1).max(128).meta({ description: 'Subscription plan' }).exactOptional(),
        'termination-protection': z
          .boolean()
          .meta({ description: 'Service is protected against termination and powering off' })
          .exactOptional(),
        'grafana-settings': JsonSchemaGrafanaSchema.meta({
          description: 'Grafana specific settings',
        }).exactOptional(),
        'ip-filter': z
          .array(z.string())
          .meta({ description: 'Allowed CIDR address blocks for incoming connections' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dbaas-grafana/:name',
    describeRoute({
      tags: ['dbaas'],
      responses: {
        '200': {
          description: '200',
          content: { 'application/json': { schema: resolver(OperationSchema) } },
        },
      },
      description: 'Create a DBaaS Grafana service',
      summary: '',
      operationId: 'create-dbaas-service-grafana',
    }),
    validator('param', z.object({ name: DbaasServiceNameSchema })),
    validator(
      'json',
      z.object({
        maintenance: z
          .object({
            dow: z
              .enum([
                'saturday',
                'tuesday',
                'never',
                'wednesday',
                'sunday',
                'friday',
                'monday',
                'thursday',
              ])
              .meta({ description: 'Day of week for installing updates' }),
            time: z.string().length(8).meta({ description: 'Time for installing updates, UTC' }),
          })
          .meta({ description: 'Automatic maintenance settings' })
          .exactOptional(),
        plan: z.string().min(1).max(128).meta({ description: 'Subscription plan' }),
        'termination-protection': z
          .boolean()
          .meta({ description: 'Service is protected against termination and powering off' })
          .exactOptional(),
        'fork-from-service': DbaasServiceNameSchema.meta({
          description: 'Service to fork from',
        }).exactOptional(),
        'grafana-settings': JsonSchemaGrafanaSchema.meta({
          description: 'Grafana specific settings',
        }).exactOptional(),
        'ip-filter': z
          .array(z.string())
          .meta({ description: 'Allowed CIDR address blocks for incoming connections' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dbaas-grafana/:name',
    describeRoute({
      tags: ['dbaas'],
      responses: {
        '200': {
          description: '200',
          content: { 'application/json': { schema: resolver(OperationSchema) } },
        },
      },
      description: null,
      summary: 'Delete a Grafana service',
      operationId: 'delete-dbaas-service-grafana',
    }),
    validator('param', z.object({ name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
