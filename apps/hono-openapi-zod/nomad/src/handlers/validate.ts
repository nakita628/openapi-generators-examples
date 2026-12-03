import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  JobValidateRequestSchema,
  BadRequestResponseResponse,
  ForbiddenResponseResponse,
  InternalServerErrorResponseResponse,
  MethodNotAllowedResponseResponse,
  PostJobValidateResponseResponse,
} from '../components'

export const validateHandler = new Hono().post(
  '/validate/job',
  describeRoute({
    operationId: 'PostJobValidateRequest',
    responses: {
      '200': PostJobValidateResponseResponse,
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
  validator('json', JobValidateRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
