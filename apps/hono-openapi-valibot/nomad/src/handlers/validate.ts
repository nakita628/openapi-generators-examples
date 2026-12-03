import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.partial(
      v.object({ region: v.string(), namespace: v.string(), idempotency_token: v.string() }),
    ),
  ),
  validator('header', v.partial(v.object({ 'x-nomad-token': v.string() }))),
  validator('json', JobValidateRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
