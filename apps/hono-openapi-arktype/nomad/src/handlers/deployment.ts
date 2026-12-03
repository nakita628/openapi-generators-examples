import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  DeploymentAllocHealthRequestSchema,
  DeploymentPauseRequestSchema,
  DeploymentPromoteRequestSchema,
  DeploymentUnblockRequestSchema,
  BadRequestResponseResponse,
  ForbiddenResponseResponse,
  GetDeploymentAllocationsResponseResponse,
  GetDeploymentResponseResponse,
  InternalServerErrorResponseResponse,
  MethodNotAllowedResponseResponse,
  PostDeploymentAllocationHealthResponseResponse,
  PostDeploymentFailResponseResponse,
  PostDeploymentPauseResponseResponse,
  PostDeploymentPromoteResponseResponse,
  PostDeploymentUnblockResponseResponse,
} from '../components'

export const deploymentHandler = new Hono()
  .get(
    '/deployment/:deploymentID',
    describeRoute({
      operationId: 'GetDeployment',
      responses: {
        '200': GetDeploymentResponseResponse,
        '400': BadRequestResponseResponse,
        '403': ForbiddenResponseResponse,
        '405': MethodNotAllowedResponseResponse,
        '500': InternalServerErrorResponseResponse,
      },
      security: [{ 'X-Nomad-Token': [] }],
      tags: ['Deployments'],
    }),
    validator('param', type({ deploymentID: 'string' })),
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
    '/deployment/allocation-health/:deploymentID',
    describeRoute({
      operationId: 'PostDeploymentAllocationHealth',
      responses: {
        '200': PostDeploymentAllocationHealthResponseResponse,
        '400': BadRequestResponseResponse,
        '403': ForbiddenResponseResponse,
        '405': MethodNotAllowedResponseResponse,
        '500': InternalServerErrorResponseResponse,
      },
      security: [{ 'X-Nomad-Token': [] }],
      tags: ['Deployments'],
    }),
    validator('param', type({ deploymentID: 'string' })),
    validator(
      'query',
      type({ 'region?': 'string', 'namespace?': 'string', 'idempotency_token?': 'string' }),
    ),
    validator('header', type({ 'x-nomad-token?': 'string' })),
    validator('json', DeploymentAllocHealthRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/deployment/allocations/:deploymentID',
    describeRoute({
      operationId: 'GetDeploymentAllocations',
      responses: {
        '200': GetDeploymentAllocationsResponseResponse,
        '400': BadRequestResponseResponse,
        '403': ForbiddenResponseResponse,
        '405': MethodNotAllowedResponseResponse,
        '500': InternalServerErrorResponseResponse,
      },
      security: [{ 'X-Nomad-Token': [] }],
      tags: ['Deployments'],
    }),
    validator('param', type({ deploymentID: 'string' })),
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
    '/deployment/fail/:deploymentID',
    describeRoute({
      operationId: 'PostDeploymentFail',
      responses: {
        '200': PostDeploymentFailResponseResponse,
        '400': BadRequestResponseResponse,
        '403': ForbiddenResponseResponse,
        '405': MethodNotAllowedResponseResponse,
        '500': InternalServerErrorResponseResponse,
      },
      security: [{ 'X-Nomad-Token': [] }],
      tags: ['Deployments'],
    }),
    validator('param', type({ deploymentID: 'string' })),
    validator(
      'query',
      type({ 'region?': 'string', 'namespace?': 'string', 'idempotency_token?': 'string' }),
    ),
    validator('header', type({ 'x-nomad-token?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/deployment/pause/:deploymentID',
    describeRoute({
      operationId: 'PostDeploymentPause',
      responses: {
        '200': PostDeploymentPauseResponseResponse,
        '400': BadRequestResponseResponse,
        '403': ForbiddenResponseResponse,
        '405': MethodNotAllowedResponseResponse,
        '500': InternalServerErrorResponseResponse,
      },
      security: [{ 'X-Nomad-Token': [] }],
      tags: ['Deployments'],
    }),
    validator('param', type({ deploymentID: 'string' })),
    validator(
      'query',
      type({ 'region?': 'string', 'namespace?': 'string', 'idempotency_token?': 'string' }),
    ),
    validator('header', type({ 'x-nomad-token?': 'string' })),
    validator('json', DeploymentPauseRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/deployment/promote/:deploymentID',
    describeRoute({
      operationId: 'PostDeploymentPromote',
      responses: {
        '200': PostDeploymentPromoteResponseResponse,
        '400': BadRequestResponseResponse,
        '403': ForbiddenResponseResponse,
        '405': MethodNotAllowedResponseResponse,
        '500': InternalServerErrorResponseResponse,
      },
      security: [{ 'X-Nomad-Token': [] }],
      tags: ['Deployments'],
    }),
    validator('param', type({ deploymentID: 'string' })),
    validator(
      'query',
      type({ 'region?': 'string', 'namespace?': 'string', 'idempotency_token?': 'string' }),
    ),
    validator('header', type({ 'x-nomad-token?': 'string' })),
    validator('json', DeploymentPromoteRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/deployment/unblock/:deploymentID',
    describeRoute({
      operationId: 'PostDeploymentUnblock',
      responses: {
        '200': PostDeploymentUnblockResponseResponse,
        '400': BadRequestResponseResponse,
        '403': ForbiddenResponseResponse,
        '405': MethodNotAllowedResponseResponse,
        '500': InternalServerErrorResponseResponse,
      },
      security: [{ 'X-Nomad-Token': [] }],
      tags: ['Deployments'],
    }),
    validator('param', type({ deploymentID: 'string' })),
    validator(
      'query',
      type({ 'region?': 'string', 'namespace?': 'string', 'idempotency_token?': 'string' }),
    ),
    validator('header', type({ 'x-nomad-token?': 'string' })),
    validator('json', DeploymentUnblockRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
