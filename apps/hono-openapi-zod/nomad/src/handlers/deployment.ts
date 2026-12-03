import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'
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
    validator('param', z.object({ deploymentID: z.string() })),
    validator(
      'query',
      z.object({
        region: z.string().exactOptional(),
        namespace: z.string().exactOptional(),
        wait: z.string().exactOptional(),
        stale: z.string().exactOptional(),
        prefix: z.string().exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        next_token: z.string().exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        index: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'x-nomad-token': z.string().exactOptional(),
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
    validator('param', z.object({ deploymentID: z.string() })),
    validator(
      'query',
      z.object({
        region: z.string().exactOptional(),
        namespace: z.string().exactOptional(),
        idempotency_token: z.string().exactOptional(),
      }),
    ),
    validator('header', z.object({ 'x-nomad-token': z.string().exactOptional() })),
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
    validator('param', z.object({ deploymentID: z.string() })),
    validator(
      'query',
      z.object({
        region: z.string().exactOptional(),
        namespace: z.string().exactOptional(),
        wait: z.string().exactOptional(),
        stale: z.string().exactOptional(),
        prefix: z.string().exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        next_token: z.string().exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        index: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        'x-nomad-token': z.string().exactOptional(),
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
    validator('param', z.object({ deploymentID: z.string() })),
    validator(
      'query',
      z.object({
        region: z.string().exactOptional(),
        namespace: z.string().exactOptional(),
        idempotency_token: z.string().exactOptional(),
      }),
    ),
    validator('header', z.object({ 'x-nomad-token': z.string().exactOptional() })),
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
    validator('param', z.object({ deploymentID: z.string() })),
    validator(
      'query',
      z.object({
        region: z.string().exactOptional(),
        namespace: z.string().exactOptional(),
        idempotency_token: z.string().exactOptional(),
      }),
    ),
    validator('header', z.object({ 'x-nomad-token': z.string().exactOptional() })),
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
    validator('param', z.object({ deploymentID: z.string() })),
    validator(
      'query',
      z.object({
        region: z.string().exactOptional(),
        namespace: z.string().exactOptional(),
        idempotency_token: z.string().exactOptional(),
      }),
    ),
    validator('header', z.object({ 'x-nomad-token': z.string().exactOptional() })),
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
    validator('param', z.object({ deploymentID: z.string() })),
    validator(
      'query',
      z.object({
        region: z.string().exactOptional(),
        namespace: z.string().exactOptional(),
        idempotency_token: z.string().exactOptional(),
      }),
    ),
    validator('header', z.object({ 'x-nomad-token': z.string().exactOptional() })),
    validator('json', DeploymentUnblockRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
