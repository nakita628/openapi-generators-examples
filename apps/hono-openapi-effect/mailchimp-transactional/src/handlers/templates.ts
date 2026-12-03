import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  TemplatesAddRequestSchema,
  TemplatesDeleteRequestSchema,
  TemplatesInfoRequestSchema,
  TemplatesListRequestSchema,
  TemplatesListResponseSchema,
  TemplatesPublishRequestSchema,
  TemplatesRenderRequestSchema,
  TemplatesRenderResponseSchema,
  TemplatesTemplateSchema,
  TemplatesTimeSeriesRequestSchema,
  TemplatesTimeSeriesResponseSchema,
  TemplatesUpdateRequestSchema,
  UnauthorizedResponse,
  ServerErrorResponse,
  TemplateInvalidDataResponse,
  TemplateNotFoundResponse,
} from '../components'

export const templatesHandler = new Hono()
  .post(
    '/templates/add',
    describeRoute({
      tags: ['Templates'],
      summary: 'Add a new template',
      description: 'Creates a new email template with the specified content and settings.',
      operationId: 'templates/add',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TemplatesTemplateSchema)),
            },
          },
        },
        '401': UnauthorizedResponse,
        '422': TemplateInvalidDataResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(TemplatesAddRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/templates/info',
    describeRoute({
      tags: ['Templates'],
      summary: 'Get template information',
      description: 'Retrieves information for an existing template.',
      operationId: 'templates/info',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TemplatesTemplateSchema)),
            },
          },
        },
        '401': UnauthorizedResponse,
        '404': TemplateNotFoundResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(TemplatesInfoRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/templates/update',
    describeRoute({
      tags: ['Templates'],
      summary: 'Update an existing template',
      description:
        'Updates the code for an existing template. If null is provided for any fields, the values will remain unchanged.',
      operationId: 'templates/update',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TemplatesTemplateSchema)),
            },
          },
        },
        '401': UnauthorizedResponse,
        '404': TemplateNotFoundResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(TemplatesUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/templates/publish',
    describeRoute({
      tags: ['Templates'],
      summary: 'Publish a template',
      description:
        'Publishes the content for the template. Any new messages sent using this template will start using the content that was previously in draft.',
      operationId: 'templates/publish',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TemplatesTemplateSchema)),
            },
          },
        },
        '401': UnauthorizedResponse,
        '404': TemplateNotFoundResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(TemplatesPublishRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/templates/delete',
    describeRoute({
      tags: ['Templates'],
      summary: 'Delete a template',
      description: 'Deletes an existing template.',
      operationId: 'templates/delete',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TemplatesTemplateSchema)),
            },
          },
        },
        '401': UnauthorizedResponse,
        '404': TemplateNotFoundResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(TemplatesDeleteRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/templates/list',
    describeRoute({
      tags: ['Templates'],
      summary: 'List all templates',
      description: 'Returns a list of all templates available to this user.',
      operationId: 'templates/list',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TemplatesListResponseSchema)),
            },
          },
        },
        '401': UnauthorizedResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(TemplatesListRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/templates/time-series',
    describeRoute({
      tags: ['Templates'],
      summary: 'Get template time series data',
      description: 'Returns the recent history (hourly stats for the last 30 days) for a template.',
      operationId: 'templates/time-series',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TemplatesTimeSeriesResponseSchema)),
            },
          },
        },
        '401': UnauthorizedResponse,
        '404': TemplateNotFoundResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(TemplatesTimeSeriesRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/templates/render',
    describeRoute({
      tags: ['Templates'],
      summary: 'Render a template',
      description:
        'Injects content and merge variables into a template, returning the HTML that results.',
      operationId: 'templates/render',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TemplatesRenderResponseSchema)),
            },
          },
        },
        '401': UnauthorizedResponse,
        '404': TemplateNotFoundResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(TemplatesRenderRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
