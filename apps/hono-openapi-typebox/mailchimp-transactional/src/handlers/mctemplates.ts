import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  MctemplatesInfoRequestSchema,
  MctemplatesInfoResponseSchema,
  MctemplatesListRequestSchema,
  MctemplatesListResponseSchema,
  MctemplatesRenderRequestSchema,
  MctemplatesRenderResponseSchema,
  MctemplatesTimeSeriesRequestSchema,
  MctemplatesTimeSeriesResponseSchema,
  UnauthorizedResponse,
  MctemplateInvalidVersionResponse,
  MctemplateNotFoundResponse,
  ServerErrorResponse,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const mctemplatesHandler = new Hono()
  .post(
    '/mctemplates/info',
    describeRoute({
      tags: ['MC Templates'],
      summary: 'Get Mailchimp Transactional template information',
      description:
        'Returns complete information about a Mailchimp Transactional template including draft and published versions',
      operationId: 'mctemplates/info',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(MctemplatesInfoResponseSchema)),
            },
          },
        },
        '401': UnauthorizedResponse,
        '404': MctemplateNotFoundResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator('json', toStandardSchemaV1(MctemplatesInfoRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/mctemplates/list',
    describeRoute({
      tags: ['MC Templates'],
      summary: 'List Mailchimp Transactional templates',
      description:
        'Returns a list of all Mailchimp Transactional templates for the authenticated user',
      operationId: 'mctemplates/list',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(MctemplatesListResponseSchema)),
            },
          },
        },
        '401': UnauthorizedResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator('json', toStandardSchemaV1(MctemplatesListRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/mctemplates/render',
    describeRoute({
      tags: ['MC Templates'],
      summary: 'Render a Mailchimp Transactional template',
      description: 'Renders a Mailchimp Transactional template with optional merge variables',
      operationId: 'mctemplates/render',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(MctemplatesRenderResponseSchema)),
            },
          },
        },
        '401': UnauthorizedResponse,
        '404': MctemplateNotFoundResponse,
        '422': MctemplateInvalidVersionResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator('json', toStandardSchemaV1(MctemplatesRenderRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/mctemplates/time-series',
    describeRoute({
      tags: ['MC Templates'],
      summary: 'Get Mailchimp Transactional template time series',
      description:
        'Returns hourly stats for the last 30 days for a Mailchimp Transactional template. Returns an empty array if the template exists but has never been used to send messages.',
      operationId: 'mctemplates/time-series',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(MctemplatesTimeSeriesResponseSchema)),
            },
          },
        },
        '401': UnauthorizedResponse,
        '404': MctemplateNotFoundResponse,
        '500': ServerErrorResponse,
      },
    }),
    validator('json', toStandardSchemaV1(MctemplatesTimeSeriesRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
