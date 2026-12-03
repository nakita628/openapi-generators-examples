import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  BadRequestResponseResponse,
  ForbiddenResponseResponse,
  GetAllocationsResponseResponse,
  InternalServerErrorResponseResponse,
  MethodNotAllowedResponseResponse,
} from '../components'

export const allocationsHandler = new Hono().get(
  '/allocations',
  describeRoute({
    operationId: 'GetAllocations',
    responses: {
      '200': GetAllocationsResponseResponse,
      '400': BadRequestResponseResponse,
      '403': ForbiddenResponseResponse,
      '405': MethodNotAllowedResponseResponse,
      '500': InternalServerErrorResponseResponse,
    },
    security: [{ 'X-Nomad-Token': [] }],
    tags: ['Allocations'],
  }),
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
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      next_token: z.string().exactOptional(),
      resources: z.stringbool().exactOptional(),
      task_states: z.stringbool().exactOptional(),
    }),
  ),
  validator(
    'header',
    z.object({
      index: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      'x-nomad-token': z.string().exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
