import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  BadRequestResponseResponse,
  ForbiddenResponseResponse,
  GetEvaluationsResponseResponse,
  InternalServerErrorResponseResponse,
  MethodNotAllowedResponseResponse,
} from '../components'

export const evaluationsHandler = new Hono().get(
  '/evaluations',
  describeRoute({
    operationId: 'GetEvaluations',
    responses: {
      '200': GetEvaluationsResponseResponse,
      '400': BadRequestResponseResponse,
      '403': ForbiddenResponseResponse,
      '405': MethodNotAllowedResponseResponse,
      '500': InternalServerErrorResponseResponse,
    },
    security: [{ 'X-Nomad-Token': [] }],
    tags: ['Evaluations'],
  }),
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
