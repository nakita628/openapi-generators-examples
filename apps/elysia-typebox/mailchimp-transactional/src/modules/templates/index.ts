import { Elysia } from 'elysia'
import {
  ApiKeySchema,
  ErrorSchema,
  InvalidKeyErrorSchema,
  MergeVarSchema,
  ServerErrorSchema,
  TemplateContentSchema,
  TemplateInvalidDataErrorSchema,
  TemplateNotFoundErrorSchema,
  TemplatesAddRequestSchema,
  TemplatesDeleteRequestSchema,
  TemplatesInfoRequestSchema,
  TemplatesListRequestSchema,
  TemplatesListResponseSchema,
  TemplatesPublishRequestSchema,
  TemplatesRenderRequestSchema,
  TemplatesRenderResponseSchema,
  TemplatesTemplateSchema,
  TemplatesTemplateHistorySchema,
  TemplatesTimeSeriesRequestSchema,
  TemplatesTimeSeriesResponseSchema,
  TemplatesUpdateRequestSchema,
} from '../../components/schemas'
import { TemplatesModel } from './model'

export const templates = new Elysia()
  .model({
    ApiKey: ApiKeySchema,
    Error: ErrorSchema,
    InvalidKeyError: InvalidKeyErrorSchema,
    MergeVar: MergeVarSchema,
    ServerError: ServerErrorSchema,
    TemplateContent: TemplateContentSchema,
    TemplateInvalidDataError: TemplateInvalidDataErrorSchema,
    TemplateNotFoundError: TemplateNotFoundErrorSchema,
    TemplatesAddRequest: TemplatesAddRequestSchema,
    TemplatesDeleteRequest: TemplatesDeleteRequestSchema,
    TemplatesInfoRequest: TemplatesInfoRequestSchema,
    TemplatesListRequest: TemplatesListRequestSchema,
    TemplatesListResponse: TemplatesListResponseSchema,
    TemplatesPublishRequest: TemplatesPublishRequestSchema,
    TemplatesRenderRequest: TemplatesRenderRequestSchema,
    TemplatesRenderResponse: TemplatesRenderResponseSchema,
    TemplatesTemplate: TemplatesTemplateSchema,
    TemplatesTemplateHistory: TemplatesTemplateHistorySchema,
    TemplatesTimeSeriesRequest: TemplatesTimeSeriesRequestSchema,
    TemplatesTimeSeriesResponse: TemplatesTimeSeriesResponseSchema,
    TemplatesUpdateRequest: TemplatesUpdateRequestSchema,
  })
  .post('/templates/add', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TemplatesAddRequest',
    response: {
      200: 'TemplatesTemplate',
      401: 'InvalidKeyError',
      422: 'TemplateInvalidDataError',
      500: 'ServerError',
    },
    detail: {
      tags: ['Templates'],
      summary: 'Add a new template',
      description: 'Creates a new email template with the specified content and settings.',
      operationId: 'templates/add',
    },
  })
  .post('/templates/info', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TemplatesInfoRequest',
    response: {
      200: 'TemplatesTemplate',
      401: 'InvalidKeyError',
      404: 'TemplateNotFoundError',
      500: 'ServerError',
    },
    detail: {
      tags: ['Templates'],
      summary: 'Get template information',
      description: 'Retrieves information for an existing template.',
      operationId: 'templates/info',
    },
  })
  .post('/templates/update', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TemplatesUpdateRequest',
    response: {
      200: 'TemplatesTemplate',
      401: 'InvalidKeyError',
      404: 'TemplateNotFoundError',
      500: 'ServerError',
    },
    detail: {
      tags: ['Templates'],
      summary: 'Update an existing template',
      description:
        'Updates the code for an existing template. If null is provided for any fields, the values will remain unchanged.',
      operationId: 'templates/update',
    },
  })
  .post('/templates/publish', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TemplatesPublishRequest',
    response: {
      200: 'TemplatesTemplate',
      401: 'InvalidKeyError',
      404: 'TemplateNotFoundError',
      500: 'ServerError',
    },
    detail: {
      tags: ['Templates'],
      summary: 'Publish a template',
      description:
        'Publishes the content for the template. Any new messages sent using this template will start using the content that was previously in draft.',
      operationId: 'templates/publish',
    },
  })
  .post('/templates/delete', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TemplatesDeleteRequest',
    response: {
      200: 'TemplatesTemplate',
      401: 'InvalidKeyError',
      404: 'TemplateNotFoundError',
      500: 'ServerError',
    },
    detail: {
      tags: ['Templates'],
      summary: 'Delete a template',
      description: 'Deletes an existing template.',
      operationId: 'templates/delete',
    },
  })
  .post('/templates/list', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TemplatesListRequest',
    response: { 200: 'TemplatesListResponse', 401: 'InvalidKeyError', 500: 'ServerError' },
    detail: {
      tags: ['Templates'],
      summary: 'List all templates',
      description: 'Returns a list of all templates available to this user.',
      operationId: 'templates/list',
    },
  })
  .post('/templates/time-series', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TemplatesTimeSeriesRequest',
    response: {
      200: 'TemplatesTimeSeriesResponse',
      401: 'InvalidKeyError',
      404: 'TemplateNotFoundError',
      500: 'ServerError',
    },
    detail: {
      tags: ['Templates'],
      summary: 'Get template time series data',
      description: 'Returns the recent history (hourly stats for the last 30 days) for a template.',
      operationId: 'templates/time-series',
    },
  })
  .post('/templates/render', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TemplatesRenderRequest',
    response: {
      200: 'TemplatesRenderResponse',
      401: 'InvalidKeyError',
      404: 'TemplateNotFoundError',
      500: 'ServerError',
    },
    detail: {
      tags: ['Templates'],
      summary: 'Render a template',
      description:
        'Injects content and merge variables into a template, returning the HTML that results.',
      operationId: 'templates/render',
    },
  })
