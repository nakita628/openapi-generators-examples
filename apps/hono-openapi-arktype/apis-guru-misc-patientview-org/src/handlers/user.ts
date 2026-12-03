import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  FhirObservationSchema,
  FhirObservationPageSchema,
  ObservationHeadingSchema,
} from '../components'

export const userHandler = new Hono()
  .get(
    '/user/:userId/availableobservationheadings',
    describeRoute({
      deprecated: false,
      description:
        'Given a User ID retrieve a list of available observation types for that user (where they have observation data).',
      operationId: 'getAvailableObservationHeadings',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type(ObservationHeadingSchema).array()) },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary: 'Get Available Observations Types For a User',
      tags: ['observation-heading-controller'],
    }),
    validator(
      'param',
      type({
        userId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userId/observations',
    describeRoute({
      deprecated: false,
      description: 'Given a User ID and search parameters, retrieve a page of observations.',
      operationId: 'getObservationsByCodes',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(FhirObservationPageSchema) } },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary: 'Get Observations of Multiple Types For a User',
      tags: ['observation-controller'],
    }),
    validator(
      'param',
      type({
        userId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    validator(
      'query',
      type({
        code: type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        limit: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        offset: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        orderDirection: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userId/observations/:code',
    describeRoute({
      deprecated: false,
      description: 'Given a User ID and observation code, retrieve all observations.',
      operationId: 'getObservationsByCode',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(type(FhirObservationSchema).array()) } },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary: 'Get Observations of a Certain Type For a User',
      tags: ['observation-controller'],
    }),
    validator(
      'param',
      type({
        userId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        code: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userId/observations/:code/patiententered',
    describeRoute({
      deprecated: false,
      description: 'Given a User ID and observation code, retrieve patient entered observations.',
      operationId: 'getPatientEnteredObservationsByCode',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(type(FhirObservationSchema).array()) } },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary: 'Get patient entered Observations of a Certain Type For a User',
      tags: ['observation-controller'],
    }),
    validator(
      'param',
      type({
        userId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        code: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/:userId/patiententeredobservationheadings',
    describeRoute({
      deprecated: false,
      description:
        'Given a User ID retrieve a list of available observation types for that user (where they have patient entered observation data).',
      operationId: 'getPatientEnteredObservationHeadings',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type(ObservationHeadingSchema).array()) },
          },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary: 'Get Available Patient Entered Observations Types For a User',
      tags: ['observation-heading-controller'],
    }),
    validator(
      'param',
      type({
        userId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
