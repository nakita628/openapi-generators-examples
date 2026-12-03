import { Elysia } from 'elysia'
import {
  ApiKeySchema,
  ErrorSchema,
  InvalidKeyErrorSchema,
  MctemplateInvalidVersionErrorSchema,
  MctemplateNotFoundErrorSchema,
  MctemplatesInfoRequestSchema,
  MctemplatesInfoResponseSchema,
  MctemplatesListRequestSchema,
  MctemplatesListResponseSchema,
  MctemplatesMcTemplateSchema,
  MctemplatesRenderRequestSchema,
  MctemplatesRenderResponseSchema,
  MctemplatesTimeSeriesSchema,
  MctemplatesTimeSeriesRequestSchema,
  MctemplatesTimeSeriesResponseSchema,
  ServerErrorSchema,
} from '../../components/schemas'
import { MctemplatesModel } from './model'

export const mctemplates = new Elysia()
  .model({
    ApiKey: ApiKeySchema,
    Error: ErrorSchema,
    InvalidKeyError: InvalidKeyErrorSchema,
    MctemplateInvalidVersionError: MctemplateInvalidVersionErrorSchema,
    MctemplateNotFoundError: MctemplateNotFoundErrorSchema,
    MctemplatesInfoRequest: MctemplatesInfoRequestSchema,
    MctemplatesInfoResponse: MctemplatesInfoResponseSchema,
    MctemplatesListRequest: MctemplatesListRequestSchema,
    MctemplatesListResponse: MctemplatesListResponseSchema,
    MctemplatesMcTemplate: MctemplatesMcTemplateSchema,
    MctemplatesRenderRequest: MctemplatesRenderRequestSchema,
    MctemplatesRenderResponse: MctemplatesRenderResponseSchema,
    MctemplatesTimeSeries: MctemplatesTimeSeriesSchema,
    MctemplatesTimeSeriesRequest: MctemplatesTimeSeriesRequestSchema,
    MctemplatesTimeSeriesResponse: MctemplatesTimeSeriesResponseSchema,
    ServerError: ServerErrorSchema,
  })
  .post('/mctemplates/info', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'MctemplatesInfoRequest',
    response: {
      200: 'MctemplatesInfoResponse',
      401: 'InvalidKeyError',
      404: 'MctemplateNotFoundError',
      500: 'ServerError',
    },
    detail: {
      tags: ['MC Templates'],
      summary: 'Get Mailchimp Transactional template information',
      description:
        'Returns complete information about a Mailchimp Transactional template including draft and published versions',
      operationId: 'mctemplates/info',
    },
  })
  .post('/mctemplates/list', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'MctemplatesListRequest',
    response: { 200: 'MctemplatesListResponse', 401: 'InvalidKeyError', 500: 'ServerError' },
    detail: {
      tags: ['MC Templates'],
      summary: 'List Mailchimp Transactional templates',
      description:
        'Returns a list of all Mailchimp Transactional templates for the authenticated user',
      operationId: 'mctemplates/list',
    },
  })
  .post('/mctemplates/render', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'MctemplatesRenderRequest',
    response: {
      200: 'MctemplatesRenderResponse',
      401: 'InvalidKeyError',
      404: 'MctemplateNotFoundError',
      422: 'MctemplateInvalidVersionError',
      500: 'ServerError',
    },
    detail: {
      tags: ['MC Templates'],
      summary: 'Render a Mailchimp Transactional template',
      description: 'Renders a Mailchimp Transactional template with optional merge variables',
      operationId: 'mctemplates/render',
    },
  })
  .post('/mctemplates/time-series', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'MctemplatesTimeSeriesRequest',
    response: {
      200: 'MctemplatesTimeSeriesResponse',
      401: 'InvalidKeyError',
      404: 'MctemplateNotFoundError',
      500: 'ServerError',
    },
    detail: {
      tags: ['MC Templates'],
      summary: 'Get Mailchimp Transactional template time series',
      description:
        'Returns hourly stats for the last 30 days for a Mailchimp Transactional template. Returns an empty array if the template exists but has never been used to send messages.',
      operationId: 'mctemplates/time-series',
    },
  })
