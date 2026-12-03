import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({ 'region?': 'string', 'namespace?': 'string', 'idempotency_token?': 'string' }),
  ),
  validator('header', type({ 'x-nomad-token?': 'string' })),
  validator('json', JobValidateRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
