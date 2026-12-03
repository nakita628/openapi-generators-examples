import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  VariableSchema,
  BadRequestResponseResponse,
  DeleteVariableResponseResponse,
  ForbiddenResponseResponse,
  GetVariableResponseResponse,
  InternalServerErrorResponseResponse,
  MethodNotAllowedResponseResponse,
  PostVariableResponseResponse,
  PutVariableResponseResponse,
} from '../components'

export const varHandler = new Hono()
  .get(
    '/var/:path',
    describeRoute({
      operationId: 'GetVariableQuery',
      responses: {
        '200': GetVariableResponseResponse,
        '400': BadRequestResponseResponse,
        '403': ForbiddenResponseResponse,
        '405': MethodNotAllowedResponseResponse,
        '500': InternalServerErrorResponseResponse,
      },
      security: [{ 'X-Nomad-Token': [] }],
      tags: ['Variables'],
    }),
    validator('param', z.object({ path: z.string() })),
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
  .put(
    '/var/:path',
    describeRoute({
      operationId: 'PutVariable',
      responses: {
        '200': PutVariableResponseResponse,
        '400': BadRequestResponseResponse,
        '403': ForbiddenResponseResponse,
        '405': MethodNotAllowedResponseResponse,
        '500': InternalServerErrorResponseResponse,
      },
      security: [{ 'X-Nomad-Token': [] }],
      tags: ['Variables'],
    }),
    validator('param', z.object({ path: z.string() })),
    validator(
      'query',
      z.object({
        region: z.string().exactOptional(),
        namespace: z.string().exactOptional(),
        idempotency_token: z.string().exactOptional(),
        cas: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    validator('header', z.object({ 'x-nomad-token': z.string().exactOptional() })),
    validator('json', VariableSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/var/:path',
    describeRoute({
      operationId: 'PostVariable',
      responses: {
        '200': PostVariableResponseResponse,
        '400': BadRequestResponseResponse,
        '403': ForbiddenResponseResponse,
        '405': MethodNotAllowedResponseResponse,
        '500': InternalServerErrorResponseResponse,
      },
      security: [{ 'X-Nomad-Token': [] }],
      tags: ['Variables'],
    }),
    validator('param', z.object({ path: z.string() })),
    validator(
      'query',
      z.object({
        region: z.string().exactOptional(),
        namespace: z.string().exactOptional(),
        idempotency_token: z.string().exactOptional(),
        cas: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    validator('header', z.object({ 'x-nomad-token': z.string().exactOptional() })),
    validator('json', VariableSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/var/:path',
    describeRoute({
      operationId: 'DeleteVariable',
      responses: {
        '200': DeleteVariableResponseResponse,
        '400': BadRequestResponseResponse,
        '403': ForbiddenResponseResponse,
        '405': MethodNotAllowedResponseResponse,
        '500': InternalServerErrorResponseResponse,
      },
      security: [{ 'X-Nomad-Token': [] }],
      tags: ['Variables'],
    }),
    validator('param', z.object({ path: z.string() })),
    validator(
      'query',
      z.object({
        region: z.string().exactOptional(),
        namespace: z.string().exactOptional(),
        idempotency_token: z.string().exactOptional(),
        cas: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    validator('header', z.object({ 'x-nomad-token': z.string().exactOptional() })),
    validator('json', VariableSchema),
    (c) => { throw new Error('Not implemented') },
  )
