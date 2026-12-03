import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  QuotaSpecSchema,
  BadRequestResponseResponse,
  CreateQuotaSpecResponseResponse,
  DeleteNamespaceResponseResponse,
  ForbiddenResponseResponse,
  GetQuotaSpecResponseResponse,
  InternalServerErrorResponseResponse,
  MethodNotAllowedResponseResponse,
  PostQuotaSpecResponseResponse,
} from '../components'

export const quotaHandler = new Hono()
  .post(
    '/quota',
    describeRoute({
      operationId: 'CreateQuotaSpec',
      responses: {
        '200': CreateQuotaSpecResponseResponse,
        '400': BadRequestResponseResponse,
        '403': ForbiddenResponseResponse,
        '405': MethodNotAllowedResponseResponse,
        '500': InternalServerErrorResponseResponse,
      },
      security: [{ 'X-Nomad-Token': [] }],
      tags: ['Enterprise'],
    }),
    validator(
      'query',
      z.object({
        region: z.string().exactOptional(),
        namespace: z.string().exactOptional(),
        idempotency_token: z.string().exactOptional(),
      }),
    ),
    validator('header', z.object({ 'x-nomad-token': z.string().exactOptional() })),
    validator('json', QuotaSpecSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/quota/:specName',
    describeRoute({
      operationId: 'GetQuotaSpec',
      responses: {
        '200': GetQuotaSpecResponseResponse,
        '400': BadRequestResponseResponse,
        '403': ForbiddenResponseResponse,
        '405': MethodNotAllowedResponseResponse,
        '500': InternalServerErrorResponseResponse,
      },
      security: [{ 'X-Nomad-Token': [] }],
      tags: ['Enterprise'],
    }),
    validator('param', z.object({ specName: z.string() })),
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
    '/quota/:specName',
    describeRoute({
      operationId: 'PostQuotaSpec',
      responses: {
        '200': PostQuotaSpecResponseResponse,
        '400': BadRequestResponseResponse,
        '403': ForbiddenResponseResponse,
        '405': MethodNotAllowedResponseResponse,
        '500': InternalServerErrorResponseResponse,
      },
      security: [{ 'X-Nomad-Token': [] }],
      tags: ['Enterprise'],
    }),
    validator('param', z.object({ specName: z.string() })),
    validator(
      'query',
      z.object({
        region: z.string().exactOptional(),
        namespace: z.string().exactOptional(),
        idempotency_token: z.string().exactOptional(),
      }),
    ),
    validator('header', z.object({ 'x-nomad-token': z.string().exactOptional() })),
    validator('json', QuotaSpecSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/quota/:specName',
    describeRoute({
      operationId: 'DeleteQuotaSpec',
      responses: {
        '200': DeleteNamespaceResponseResponse,
        '400': BadRequestResponseResponse,
        '403': ForbiddenResponseResponse,
        '405': MethodNotAllowedResponseResponse,
        '500': InternalServerErrorResponseResponse,
      },
      security: [{ 'X-Nomad-Token': [] }],
      tags: ['Enterprise'],
    }),
    validator('param', z.object({ specName: z.string() })),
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
