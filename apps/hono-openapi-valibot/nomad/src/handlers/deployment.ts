import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    validator('param', v.object({ deploymentID: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          region: v.string(),
          namespace: v.string(),
          wait: v.string(),
          stale: v.string(),
          prefix: v.string(),
          per_page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          next_token: v.string(),
        }),
      ),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          index: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'x-nomad-token': v.string(),
        }),
      ),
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
    validator('param', v.object({ deploymentID: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({ region: v.string(), namespace: v.string(), idempotency_token: v.string() }),
      ),
    ),
    validator('header', v.partial(v.object({ 'x-nomad-token': v.string() }))),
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
    validator('param', v.object({ deploymentID: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          region: v.string(),
          namespace: v.string(),
          wait: v.string(),
          stale: v.string(),
          prefix: v.string(),
          per_page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          next_token: v.string(),
        }),
      ),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          index: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          'x-nomad-token': v.string(),
        }),
      ),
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
    validator('param', v.object({ deploymentID: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({ region: v.string(), namespace: v.string(), idempotency_token: v.string() }),
      ),
    ),
    validator('header', v.partial(v.object({ 'x-nomad-token': v.string() }))),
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
    validator('param', v.object({ deploymentID: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({ region: v.string(), namespace: v.string(), idempotency_token: v.string() }),
      ),
    ),
    validator('header', v.partial(v.object({ 'x-nomad-token': v.string() }))),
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
    validator('param', v.object({ deploymentID: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({ region: v.string(), namespace: v.string(), idempotency_token: v.string() }),
      ),
    ),
    validator('header', v.partial(v.object({ 'x-nomad-token': v.string() }))),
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
    validator('param', v.object({ deploymentID: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({ region: v.string(), namespace: v.string(), idempotency_token: v.string() }),
      ),
    ),
    validator('header', v.partial(v.object({ 'x-nomad-token': v.string() }))),
    validator('json', DeploymentUnblockRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
