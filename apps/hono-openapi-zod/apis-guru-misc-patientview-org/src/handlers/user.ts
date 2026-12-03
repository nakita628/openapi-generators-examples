import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
          content: { 'application/json': { schema: resolver(z.array(ObservationHeadingSchema)) } },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary: 'Get Available Observations Types For a User',
      tags: ['observation-heading-controller'],
    }),
    validator('param', z.object({ userId: z.coerce.bigint().pipe(z.int64()) })),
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
    validator('param', z.object({ userId: z.coerce.bigint().pipe(z.int64()) })),
    validator(
      'query',
      z.object({
        code: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
        limit: z.coerce.bigint().pipe(z.int64()),
        offset: z.coerce.bigint().pipe(z.int64()),
        orderDirection: z.string(),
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
          content: { '*/*': { schema: resolver(z.array(FhirObservationSchema)) } },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary: 'Get Observations of a Certain Type For a User',
      tags: ['observation-controller'],
    }),
    validator('param', z.object({ userId: z.coerce.bigint().pipe(z.int64()), code: z.string() })),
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
          content: { '*/*': { schema: resolver(z.array(FhirObservationSchema)) } },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary: 'Get patient entered Observations of a Certain Type For a User',
      tags: ['observation-controller'],
    }),
    validator('param', z.object({ userId: z.coerce.bigint().pipe(z.int64()), code: z.string() })),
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
          content: { 'application/json': { schema: resolver(z.array(ObservationHeadingSchema)) } },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary: 'Get Available Patient Entered Observations Types For a User',
      tags: ['observation-heading-controller'],
    }),
    validator('param', z.object({ userId: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
