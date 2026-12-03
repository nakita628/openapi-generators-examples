import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  JsonSchemaThanosSchema,
  OperationSchema,
  DbaasServiceThanosSchema,
  DbaasServiceNameSchema,
  DbaasUserUsernameSchema,
  DbaasUserThanosSecretsSchema,
} from '../components'

export const dbaasThanosHandler = new Hono()
  .put(
    '/dbaas-thanos/:name/maintenance/start',
    describeRoute({
      tags: ['dbaas'],
      responses: {
        '200': {
          description: '200',
          content: { 'application/json': { schema: resolver(OperationSchema) } },
        },
      },
      description: null,
      summary: 'Initiate Thanos maintenance update',
      operationId: 'start-dbaas-thanos-maintenance',
    }),
    validator('param', type({ name: DbaasServiceNameSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dbaas-thanos/:service-name/user/:username/password/reveal',
    describeRoute({
      tags: ['dbaas'],
      responses: {
        '200': {
          description: '200',
          content: { 'application/json': { schema: resolver(DbaasUserThanosSecretsSchema) } },
        },
      },
      description: null,
      summary: 'Reveal the secrets of a DBaaS Thanos user',
      operationId: 'reveal-dbaas-thanos-user-password',
    }),
    validator(
      'param',
      type({ 'service-name': DbaasServiceNameSchema, username: DbaasUserUsernameSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dbaas-thanos/:name',
    describeRoute({
      tags: ['dbaas'],
      responses: {
        '200': {
          description: '200',
          content: { 'application/json': { schema: resolver(DbaasServiceThanosSchema) } },
        },
      },
      description: 'Get a DBaaS Thanos service',
      summary: '',
      operationId: 'get-dbaas-service-thanos',
    }),
    validator('param', type({ name: DbaasServiceNameSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dbaas-thanos/:name',
    describeRoute({
      tags: ['dbaas'],
      responses: {
        '200': {
          description: '200',
          content: { 'application/json': { schema: resolver(OperationSchema) } },
        },
      },
      description: 'Update a DBaaS Thanos service',
      summary: '',
      operationId: 'update-dbaas-service-thanos',
    }),
    validator('param', type({ name: DbaasServiceNameSchema })),
    validator(
      'json',
      type({
        'maintenance?': type({
          dow: type(
            "'saturday' | 'tuesday' | 'never' | 'wednesday' | 'sunday' | 'friday' | 'monday' | 'thursday'",
          ).describe('Day of week for installing updates'),
          time: type('string')
            .narrow((data, ctx) => [...data].length === 8 || ctx.mustBe('exactly 8 characters'))
            .describe('Time for installing updates, UTC'),
        }).describe('Automatic maintenance settings'),
        'plan?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe('Subscription plan'),
        'termination-protection?': type('boolean').describe(
          'Service is protected against termination and powering off',
        ),
        'ip-filter?': type('string[]').describe(
          'Allowed CIDR address blocks for incoming connections',
        ),
        'thanos-settings?': JsonSchemaThanosSchema.describe('Thanos specific settings'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dbaas-thanos/:name',
    describeRoute({
      tags: ['dbaas'],
      responses: {
        '200': {
          description: '200',
          content: { 'application/json': { schema: resolver(OperationSchema) } },
        },
      },
      description: 'Create a DBaaS Thanos service',
      summary: 'Create a DBaaS Thanos service',
      operationId: 'create-dbaas-service-thanos',
    }),
    validator('param', type({ name: DbaasServiceNameSchema })),
    validator(
      'json',
      type({
        'maintenance?': type({
          dow: type(
            "'saturday' | 'tuesday' | 'never' | 'wednesday' | 'sunday' | 'friday' | 'monday' | 'thursday'",
          ).describe('Day of week for installing updates'),
          time: type('string')
            .narrow((data, ctx) => [...data].length === 8 || ctx.mustBe('exactly 8 characters'))
            .describe('Time for installing updates, UTC'),
        }).describe('Automatic maintenance settings'),
        plan: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe('Subscription plan'),
        'termination-protection?': type('boolean').describe(
          'Service is protected against termination and powering off',
        ),
        'ip-filter?': type('string[]').describe(
          'Allowed CIDR address blocks for incoming connections',
        ),
        'thanos-settings?': JsonSchemaThanosSchema.describe('Thanos specific settings'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dbaas-thanos/:name',
    describeRoute({
      tags: ['dbaas'],
      responses: {
        '200': {
          description: '200',
          content: { 'application/json': { schema: resolver(OperationSchema) } },
        },
      },
      description: null,
      summary: 'Delete a Thanos service',
      operationId: 'delete-dbaas-service-thanos',
    }),
    validator('param', type({ name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
