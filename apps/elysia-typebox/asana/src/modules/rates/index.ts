import { Elysia } from 'elysia'
import {
  EmptyResponseSchema,
  ErrorSchema,
  ErrorResponseSchema,
  NextPageSchema,
  PlaceholderCompactSchema,
  PlaceholderRateCompactSchema,
  ProjectCompactSchema,
  RateCompactSchema,
  RateOrPlaceholderCompactSchema,
  RateRequestSchema,
  RateResponseSchema,
  RateUpdateRequestSchema,
  UserCompactSchema,
} from '../../components/schemas'
import { RatesModel } from './model'

export const rates = new Elysia()
  .model({
    EmptyResponse: EmptyResponseSchema,
    Error: ErrorSchema,
    ErrorResponse: ErrorResponseSchema,
    NextPage: NextPageSchema,
    PlaceholderCompact: PlaceholderCompactSchema,
    PlaceholderRateCompact: PlaceholderRateCompactSchema,
    ProjectCompact: ProjectCompactSchema,
    RateCompact: RateCompactSchema,
    RateOrPlaceholderCompact: RateOrPlaceholderCompactSchema,
    RateRequest: RateRequestSchema,
    RateResponse: RateResponseSchema,
    RateUpdateRequest: RateUpdateRequestSchema,
    UserCompact: UserCompactSchema,
  })
  .get('/rates', ({ query }) => { throw new Error('Not implemented') }, {
    query: RatesModel.getRatesQuery,
    response: {
      200: RatesModel.getRatesResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      402: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Rates'],
      summary: 'Get multiple rates',
      description:
        'Returns a list of `rate` records. The possible types for `parent` in this request are `project`. An additional `resource` (`user` GID or `placeholder` GID) can be passed in to filter to a specific rate.\n\nModifying placeholder rates is only available for Enterprise and Enterprise+ users.',
      operationId: 'getRates',
      security: [{ personalAccessToken: [] }, { oauth2: [] }],
    },
  })
  .post('/rates', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: RatesModel.createRateQuery,
    body: RatesModel.createRateBody,
    response: {
      201: RatesModel.createRateResponse201,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      402: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Rates'],
      summary: 'Create a rate',
      description: 'Creates a new rate for a `parent` + `resource` combination.',
      operationId: 'createRate',
      security: [{ personalAccessToken: [] }, { oauth2: [] }],
    },
  })
  .get('/rates/:rate_gid', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: RatesModel.getRateParams,
    query: RatesModel.getRateQuery,
    response: {
      200: RatesModel.getRateResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      402: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Rates'],
      summary: 'Get a rate',
      description: 'Returns the complete rate record for a single rate.',
      operationId: 'getRate',
      security: [{ personalAccessToken: [] }, { oauth2: [] }],
    },
  })
  .put('/rates/:rate_gid', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: RatesModel.updateRateParams,
    query: RatesModel.updateRateQuery,
    body: RatesModel.updateRateBody,
    response: {
      200: RatesModel.updateRateResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      402: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Rates'],
      summary: 'Update a rate',
      description:
        'An existing rate can be updated by making a PUT request on the URL for\nthat rate. Only the fields provided in the `data` block will be updated;\nany unspecified fields will remain unchanged. (note that at this time, the only field that can be updated is the `rate` field.)\n\nReturns the complete updated rate record.',
      operationId: 'updateRate',
      security: [{ personalAccessToken: [] }, { oauth2: [] }],
    },
  })
  .delete('/rates/:rate_gid', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: RatesModel.deleteRateParams,
    query: RatesModel.deleteRateQuery,
    response: {
      200: RatesModel.deleteRateResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      402: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Rates'],
      summary: 'Delete a rate',
      description: 'Deletes a rate.',
      operationId: 'deleteRate',
      security: [{ personalAccessToken: [] }, { oauth2: [] }],
    },
  })
