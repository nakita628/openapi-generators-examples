import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  BadRequestResponseResponse,
  ForbiddenResponseResponse,
  GetStatusLeaderResponseResponse,
  GetStatusPeersResponseResponse,
  InternalServerErrorResponseResponse,
  MethodNotAllowedResponseResponse,
} from '../components'

export const statusHandler = new Hono()
  .get(
    '/status/leader',
    describeRoute({
      operationId: 'GetStatusLeader',
      responses: {
        '200': GetStatusLeaderResponseResponse,
        '400': BadRequestResponseResponse,
        '403': ForbiddenResponseResponse,
        '405': MethodNotAllowedResponseResponse,
        '500': InternalServerErrorResponseResponse,
      },
      security: [{ 'X-Nomad-Token': [] }],
      tags: ['Status'],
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
  .get(
    '/status/peers',
    describeRoute({
      operationId: 'GetStatusPeers',
      responses: {
        '200': GetStatusPeersResponseResponse,
        '400': BadRequestResponseResponse,
        '403': ForbiddenResponseResponse,
        '405': MethodNotAllowedResponseResponse,
        '500': InternalServerErrorResponseResponse,
      },
      security: [{ 'X-Nomad-Token': [] }],
      tags: ['Status'],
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
