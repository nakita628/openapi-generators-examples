import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  JobRegisterRequestSchema,
  JobsParseRequestSchema,
  BadRequestResponseResponse,
  ForbiddenResponseResponse,
  GetJobsResponseResponse,
  InternalServerErrorResponseResponse,
  MethodNotAllowedResponseResponse,
  PostJobParseResponseResponse,
  RegisterJobResponseResponse,
} from '../components'

export const jobsHandler = new Hono()
  .get(
    '/jobs',
    describeRoute({
      operationId: 'GetJobs',
      responses: {
        '200': GetJobsResponseResponse,
        '400': BadRequestResponseResponse,
        '403': ForbiddenResponseResponse,
        '405': MethodNotAllowedResponseResponse,
        '500': InternalServerErrorResponseResponse,
      },
      security: [{ 'X-Nomad-Token': [] }],
      tags: ['Jobs'],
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
  .post(
    '/jobs',
    describeRoute({
      operationId: 'RegisterJob',
      responses: {
        '200': RegisterJobResponseResponse,
        '400': BadRequestResponseResponse,
        '403': ForbiddenResponseResponse,
        '405': MethodNotAllowedResponseResponse,
        '500': InternalServerErrorResponseResponse,
      },
      security: [{ 'X-Nomad-Token': [] }],
      tags: ['Jobs'],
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
    validator('json', JobRegisterRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/jobs/parse',
    describeRoute({
      operationId: 'PostJobParse',
      responses: {
        '200': PostJobParseResponseResponse,
        '400': BadRequestResponseResponse,
        '403': ForbiddenResponseResponse,
        '405': MethodNotAllowedResponseResponse,
        '500': InternalServerErrorResponseResponse,
      },
      tags: ['Jobs'],
    }),
    validator('json', JobsParseRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
