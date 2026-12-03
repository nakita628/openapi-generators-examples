import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  AutopilotConfigurationSchema,
  SchedulerConfigurationSchema,
  BadRequestResponseResponse,
  DeleteOperatorRaftPeerResponseResponse,
  ForbiddenResponseResponse,
  GetOperatorAutopilotConfigurationResponseResponse,
  GetOperatorAutopilotHealthResponseResponse,
  GetOperatorRaftConfigurationResponseResponse,
  GetOperatorSchedulerConfigurationResponseResponse,
  InternalServerErrorResponseResponse,
  MethodNotAllowedResponseResponse,
  PostOperatorSchedulerConfigurationResponseResponse,
  PutOperatorAutopilotConfigurationResponseResponse,
} from '../components'

export const operatorHandler = new Hono()
  .get(
    '/operator/autopilot/configuration',
    describeRoute({
      operationId: 'GetOperatorAutopilotConfiguration',
      responses: {
        '200': GetOperatorAutopilotConfigurationResponseResponse,
        '400': BadRequestResponseResponse,
        '403': ForbiddenResponseResponse,
        '405': MethodNotAllowedResponseResponse,
        '500': InternalServerErrorResponseResponse,
      },
      security: [{ 'X-Nomad-Token': [] }],
      tags: ['Operator'],
    }),
    validator(
      'query',
      type({
        'region?': 'string',
        'namespace?': 'string',
        'wait?': 'string',
        'stale?': 'string',
        'prefix?': 'string',
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'next_token?': 'string',
      }),
    ),
    validator(
      'header',
      type({
        'index?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'x-nomad-token?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/operator/autopilot/configuration',
    describeRoute({
      operationId: 'PutOperatorAutopilotConfiguration',
      responses: {
        '200': PutOperatorAutopilotConfigurationResponseResponse,
        '400': BadRequestResponseResponse,
        '403': ForbiddenResponseResponse,
        '405': MethodNotAllowedResponseResponse,
        '500': InternalServerErrorResponseResponse,
      },
      security: [{ 'X-Nomad-Token': [] }],
      tags: ['Operator'],
    }),
    validator(
      'query',
      type({ 'region?': 'string', 'namespace?': 'string', 'idempotency_token?': 'string' }),
    ),
    validator('header', type({ 'x-nomad-token?': 'string' })),
    validator('json', AutopilotConfigurationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/operator/autopilot/health',
    describeRoute({
      operationId: 'GetOperatorAutopilotHealth',
      responses: {
        '200': GetOperatorAutopilotHealthResponseResponse,
        '400': BadRequestResponseResponse,
        '403': ForbiddenResponseResponse,
        '405': MethodNotAllowedResponseResponse,
        '500': InternalServerErrorResponseResponse,
      },
      security: [{ 'X-Nomad-Token': [] }],
      tags: ['Operator'],
    }),
    validator(
      'query',
      type({
        'region?': 'string',
        'namespace?': 'string',
        'wait?': 'string',
        'stale?': 'string',
        'prefix?': 'string',
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'next_token?': 'string',
      }),
    ),
    validator(
      'header',
      type({
        'index?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'x-nomad-token?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/operator/raft/configuration',
    describeRoute({
      operationId: 'GetOperatorRaftConfiguration',
      responses: {
        '200': GetOperatorRaftConfigurationResponseResponse,
        '400': BadRequestResponseResponse,
        '403': ForbiddenResponseResponse,
        '405': MethodNotAllowedResponseResponse,
        '500': InternalServerErrorResponseResponse,
      },
      security: [{ 'X-Nomad-Token': [] }],
      tags: ['Operator'],
    }),
    validator(
      'query',
      type({
        'region?': 'string',
        'namespace?': 'string',
        'wait?': 'string',
        'stale?': 'string',
        'prefix?': 'string',
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'next_token?': 'string',
      }),
    ),
    validator(
      'header',
      type({
        'index?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'x-nomad-token?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/operator/raft/peer',
    describeRoute({
      operationId: 'DeleteOperatorRaftPeer',
      responses: {
        '200': DeleteOperatorRaftPeerResponseResponse,
        '400': BadRequestResponseResponse,
        '403': ForbiddenResponseResponse,
        '405': MethodNotAllowedResponseResponse,
        '500': InternalServerErrorResponseResponse,
      },
      security: [{ 'X-Nomad-Token': [] }],
      tags: ['Operator'],
    }),
    validator(
      'query',
      type({ 'region?': 'string', 'namespace?': 'string', 'idempotency_token?': 'string' }),
    ),
    validator('header', type({ 'x-nomad-token?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/operator/scheduler/configuration',
    describeRoute({
      operationId: 'GetOperatorSchedulerConfiguration',
      responses: {
        '200': GetOperatorSchedulerConfigurationResponseResponse,
        '400': BadRequestResponseResponse,
        '403': ForbiddenResponseResponse,
        '405': MethodNotAllowedResponseResponse,
        '500': InternalServerErrorResponseResponse,
      },
      security: [{ 'X-Nomad-Token': [] }],
      tags: ['Operator'],
    }),
    validator(
      'query',
      type({
        'region?': 'string',
        'namespace?': 'string',
        'wait?': 'string',
        'stale?': 'string',
        'prefix?': 'string',
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'next_token?': 'string',
      }),
    ),
    validator(
      'header',
      type({
        'index?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'x-nomad-token?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/operator/scheduler/configuration',
    describeRoute({
      operationId: 'PostOperatorSchedulerConfiguration',
      responses: {
        '200': PostOperatorSchedulerConfigurationResponseResponse,
        '400': BadRequestResponseResponse,
        '403': ForbiddenResponseResponse,
        '405': MethodNotAllowedResponseResponse,
        '500': InternalServerErrorResponseResponse,
      },
      security: [{ 'X-Nomad-Token': [] }],
      tags: ['Operator'],
    }),
    validator(
      'query',
      type({ 'region?': 'string', 'namespace?': 'string', 'idempotency_token?': 'string' }),
    ),
    validator('header', type({ 'x-nomad-token?': 'string' })),
    validator('json', SchedulerConfigurationSchema),
    (c) => { throw new Error('Not implemented') },
  )
