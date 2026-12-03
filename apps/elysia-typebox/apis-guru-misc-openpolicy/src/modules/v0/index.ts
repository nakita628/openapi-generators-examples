import { Elysia } from 'elysia'
import {
  _200ExplanationsSchema,
  _200MetricsSchema,
  _200ProvenanceSchema,
  _200ResultSchema,
  _400Schema,
  _404Schema,
} from '../../components/schemas'
import { V0Model } from './model'

export const v0 = new Elysia()
  .model({
    _200Explanations: _200ExplanationsSchema,
    _200Metrics: _200MetricsSchema,
    _200Provenance: _200ProvenanceSchema,
    _200Result: _200ResultSchema,
    _400: _400Schema,
    _404: _404Schema,
  })
  .post('/v0/data/:path', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V0Model.getDocumentWithWebHookParams,
    query: V0Model.getDocumentWithWebHookQuery,
    response: {
      200: V0Model.getDocumentWithWebHookResponse200,
      400: '_400',
      404: '_404',
      500: '_400',
    },
    detail: {
      tags: ['Data API'],
      summary: 'Get a document (with webhook)',
      description:
        'The example given here assumes you have created a policy (with `PUT /v1/policies/{path}`), such as:\n\n  ```yaml\n  package opa.examples\n  import input.example.flag\n  allow_request { flag == true }\n  ```\n\nThe server will return a *not found* (404) response if the requested document is missing or undefined.\n',
      operationId: 'getDocumentWithWebHook',
    },
  })
