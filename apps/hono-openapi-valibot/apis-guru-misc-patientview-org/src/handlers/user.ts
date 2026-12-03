import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
          content: { 'application/json': { schema: resolver(v.array(ObservationHeadingSchema)) } },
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
      v.object({
        userId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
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
      v.object({
        userId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        code: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        limit: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        offset: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        orderDirection: v.string(),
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
          content: { '*/*': { schema: resolver(v.array(FhirObservationSchema)) } },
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
      v.object({
        userId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        code: v.string(),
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
          content: { '*/*': { schema: resolver(v.array(FhirObservationSchema)) } },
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
      v.object({
        userId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        code: v.string(),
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
          content: { 'application/json': { schema: resolver(v.array(ObservationHeadingSchema)) } },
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
      v.object({
        userId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
