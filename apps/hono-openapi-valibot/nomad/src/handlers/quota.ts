import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.partial(
        v.object({ region: v.string(), namespace: v.string(), idempotency_token: v.string() }),
      ),
    ),
    validator('header', v.partial(v.object({ 'x-nomad-token': v.string() }))),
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
    validator('param', v.object({ specName: v.string() })),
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
    validator('param', v.object({ specName: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({ region: v.string(), namespace: v.string(), idempotency_token: v.string() }),
      ),
    ),
    validator('header', v.partial(v.object({ 'x-nomad-token': v.string() }))),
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
    validator('param', v.object({ specName: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({ region: v.string(), namespace: v.string(), idempotency_token: v.string() }),
      ),
    ),
    validator('header', v.partial(v.object({ 'x-nomad-token': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
