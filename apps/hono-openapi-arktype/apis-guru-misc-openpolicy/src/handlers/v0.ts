import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  BadRequestResponseResponse,
  NotFoundResponseResponse,
  ServerErrorResponseResponse,
  SuccessResponseResponse,
} from '../components'

export const v0Handler = new Hono().post(
  '/v0/data/:path',
  describeRoute({
    description:
      'The example given here assumes you have created a policy (with `PUT /v1/policies/{path}`), such as:\n\n  ```yaml\n  package opa.examples\n  import input.example.flag\n  allow_request { flag == true }\n  ```\n\nThe server will return a *not found* (404) response if the requested document is missing or undefined.\n',
    operationId: 'getDocumentWithWebHook',
    responses: {
      '200': SuccessResponseResponse,
      '400': BadRequestResponseResponse,
      '404': NotFoundResponseResponse,
      '500': ServerErrorResponseResponse,
    },
    summary: 'Get a document (with webhook)',
    tags: ['Data API'],
  }),
  validator('param', type({ path: 'string' })),
  validator(
    'query',
    type({
      'pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
