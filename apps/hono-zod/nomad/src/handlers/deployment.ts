import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  DeploymentAllocHealthRequestSchema,
  DeploymentPauseRequestSchema,
  DeploymentPromoteRequestSchema,
  DeploymentUnblockRequestSchema,
} from '../components'

export const deploymentHandler = new Hono()
  .get(
    '/deployment/:deploymentID',
    sValidator('param', z.object({ deploymentID: z.string() })),
    sValidator(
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
    sValidator(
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
    sValidator('param', z.object({ deploymentID: z.string() })),
    sValidator(
      'query',
      z.object({
        region: z.string().exactOptional(),
        namespace: z.string().exactOptional(),
        idempotency_token: z.string().exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-nomad-token': z.string().exactOptional() })),
    sValidator('json', DeploymentAllocHealthRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/deployment/allocations/:deploymentID',
    sValidator('param', z.object({ deploymentID: z.string() })),
    sValidator(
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
    sValidator(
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
    sValidator('param', z.object({ deploymentID: z.string() })),
    sValidator(
      'query',
      z.object({
        region: z.string().exactOptional(),
        namespace: z.string().exactOptional(),
        idempotency_token: z.string().exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-nomad-token': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/deployment/pause/:deploymentID',
    sValidator('param', z.object({ deploymentID: z.string() })),
    sValidator(
      'query',
      z.object({
        region: z.string().exactOptional(),
        namespace: z.string().exactOptional(),
        idempotency_token: z.string().exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-nomad-token': z.string().exactOptional() })),
    sValidator('json', DeploymentPauseRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/deployment/promote/:deploymentID',
    sValidator('param', z.object({ deploymentID: z.string() })),
    sValidator(
      'query',
      z.object({
        region: z.string().exactOptional(),
        namespace: z.string().exactOptional(),
        idempotency_token: z.string().exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-nomad-token': z.string().exactOptional() })),
    sValidator('json', DeploymentPromoteRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/deployment/unblock/:deploymentID',
    sValidator('param', z.object({ deploymentID: z.string() })),
    sValidator(
      'query',
      z.object({
        region: z.string().exactOptional(),
        namespace: z.string().exactOptional(),
        idempotency_token: z.string().exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-nomad-token': z.string().exactOptional() })),
    sValidator('json', DeploymentUnblockRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
