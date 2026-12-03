import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  BusinessItemResourceSchema,
  BusinessItemResourceCollectionSchema,
  HouseSchema,
  LaidPaperTypeSchema,
  LayingBodyResourceCollectionSchema,
  ParliamentaryProcessSchema,
  ProblemDetailsSchema,
  ProcedureDetailsResourceSchema,
  ProcedureResourceCollectionSchema,
  ProposedNegativeStatutoryInstrumentResourceSchema,
  ProposedNegativeStatutoryInstrumentResourceCollectionSchema,
  StatutoryInstrumentResourceSchema,
  StatutoryInstrumentResourceCollectionSchema,
  StatutoryInstrumentTypeSchema,
} from '../components'

export const apiHandler = new Hono()
  .get(
    '/api/v1/BusinessItem/:id',
    describeRoute({
      operationId: 'GetBusinessItemById',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(BusinessItemResourceSchema) },
            'text/json': { schema: resolver(BusinessItemResourceSchema) },
            'text/plain': { schema: resolver(BusinessItemResourceSchema) },
          },
          description: 'The requested business item',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'text/json': { schema: resolver(ProblemDetailsSchema) },
            'text/plain': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Bad Request',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'text/json': { schema: resolver(ProblemDetailsSchema) },
            'text/plain': { schema: resolver(ProblemDetailsSchema) },
          },
          description: "If the item doesn't exist",
        },
      },
      summary: 'Returns business item by ID.',
      tags: ['BusinessItem'],
    }),
    validator('param', v.object({ id: v.string() })),
    validator('query', v.partial(v.object({ LaidPaper: LaidPaperTypeSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/LayingBody',
    describeRoute({
      operationId: 'GetLayingBodies',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(LayingBodyResourceCollectionSchema) },
            'text/json': { schema: resolver(LayingBodyResourceCollectionSchema) },
            'text/plain': { schema: resolver(LayingBodyResourceCollectionSchema) },
          },
          description: 'Success',
        },
      },
      summary: 'Returns all laying bodies.',
      tags: ['LayingBody'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/Procedure',
    describeRoute({
      operationId: 'GetProceduresV1',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(ProcedureResourceCollectionSchema) },
            'text/json': { schema: resolver(ProcedureResourceCollectionSchema) },
            'text/plain': { schema: resolver(ProcedureResourceCollectionSchema) },
          },
          description: 'Success',
        },
      },
      summary: 'Returns all procedures.',
      tags: ['Procedure'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/Procedure/:id',
    describeRoute({
      operationId: 'GetProceduresByIdV1',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(ProcedureDetailsResourceSchema) },
            'text/json': { schema: resolver(ProcedureDetailsResourceSchema) },
            'text/plain': { schema: resolver(ProcedureDetailsResourceSchema) },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'text/json': { schema: resolver(ProblemDetailsSchema) },
            'text/plain': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Bad Request',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'text/json': { schema: resolver(ProblemDetailsSchema) },
            'text/plain': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Not Found',
        },
      },
      summary: 'Returns procedure by ID.',
      tags: ['Procedure'],
    }),
    validator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/ProposedNegativeStatutoryInstrument',
    describeRoute({
      operationId: 'GetProposedNegativeStatutoryInstruments',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(ProposedNegativeStatutoryInstrumentResourceCollectionSchema),
            },
            'text/json': {
              schema: resolver(ProposedNegativeStatutoryInstrumentResourceCollectionSchema),
            },
            'text/plain': {
              schema: resolver(ProposedNegativeStatutoryInstrumentResourceCollectionSchema),
            },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'text/json': { schema: resolver(ProblemDetailsSchema) },
            'text/plain': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Bad Request',
        },
      },
      summary: 'Returns a list of proposed negative statutory instruments.',
      tags: ['ProposedNegativeStatutoryInstrument'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          Name: v.string(),
          RecommendedForProcedureChange: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          DepartmentId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
            v.maxValue(2147483647),
          ),
          LayingBodyId: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9]{8}$/)),
          Skip: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(0),
            v.maxValue(2147483647),
          ),
          Take: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(0),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/ProposedNegativeStatutoryInstrument/:id',
    describeRoute({
      operationId: 'GetProposedNegativeStatutoryInstrumentById',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(ProposedNegativeStatutoryInstrumentResourceSchema),
            },
            'text/json': { schema: resolver(ProposedNegativeStatutoryInstrumentResourceSchema) },
            'text/plain': { schema: resolver(ProposedNegativeStatutoryInstrumentResourceSchema) },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'text/json': { schema: resolver(ProblemDetailsSchema) },
            'text/plain': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Bad Request',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'text/json': { schema: resolver(ProblemDetailsSchema) },
            'text/plain': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Not Found',
        },
      },
      summary: 'Returns proposed negative statutory instrument by ID.',
      tags: ['ProposedNegativeStatutoryInstrument'],
    }),
    validator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/ProposedNegativeStatutoryInstrument/:id/BusinessItems',
    describeRoute({
      operationId: 'GetBusinessItemsByProposedNegativeStatutoryInstrumentId',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(BusinessItemResourceCollectionSchema) },
            'text/json': { schema: resolver(BusinessItemResourceCollectionSchema) },
            'text/plain': { schema: resolver(BusinessItemResourceCollectionSchema) },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'text/json': { schema: resolver(ProblemDetailsSchema) },
            'text/plain': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Bad Request',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'text/json': { schema: resolver(ProblemDetailsSchema) },
            'text/plain': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Not Found',
        },
      },
      summary: 'Returns business items belonging to a proposed negative statutory instrument.',
      tags: ['ProposedNegativeStatutoryInstrument'],
    }),
    validator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/StatutoryInstrument',
    describeRoute({
      operationId: 'GetStatutoryInstruments',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(StatutoryInstrumentResourceCollectionSchema) },
            'text/json': { schema: resolver(StatutoryInstrumentResourceCollectionSchema) },
            'text/plain': { schema: resolver(StatutoryInstrumentResourceCollectionSchema) },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'text/json': { schema: resolver(ProblemDetailsSchema) },
            'text/plain': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Bad Request',
        },
      },
      summary: 'Returns a list of statutory instruments.',
      tags: ['StatutoryInstrument'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          Name: v.string(),
          StatutoryInstrumentType: StatutoryInstrumentTypeSchema,
          ScheduledDebate: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          MotionToStop: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          ConcernsRaisedByCommittee: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          ParliamentaryProcessConcluded: ParliamentaryProcessSchema,
          DepartmentId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
            v.maxValue(2147483647),
          ),
          LayingBodyId: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9]{8}$/)),
          House: HouseSchema,
          Skip: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(0),
            v.maxValue(2147483647),
          ),
          Take: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(0),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/StatutoryInstrument/:id',
    describeRoute({
      operationId: 'GetStatutoryInstrumentById',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(StatutoryInstrumentResourceSchema) },
            'text/json': { schema: resolver(StatutoryInstrumentResourceSchema) },
            'text/plain': { schema: resolver(StatutoryInstrumentResourceSchema) },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'text/json': { schema: resolver(ProblemDetailsSchema) },
            'text/plain': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Bad Request',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'text/json': { schema: resolver(ProblemDetailsSchema) },
            'text/plain': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Not Found',
        },
      },
      summary: 'Returns a statutory instrument by ID.',
      tags: ['StatutoryInstrument'],
    }),
    validator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/StatutoryInstrument/:id/BusinessItems',
    describeRoute({
      operationId: 'GetBusinessItemsByStatutoryInstrumentId',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(BusinessItemResourceCollectionSchema) },
            'text/json': { schema: resolver(BusinessItemResourceCollectionSchema) },
            'text/plain': { schema: resolver(BusinessItemResourceCollectionSchema) },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'text/json': { schema: resolver(ProblemDetailsSchema) },
            'text/plain': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Bad Request',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'text/json': { schema: resolver(ProblemDetailsSchema) },
            'text/plain': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Not Found',
        },
      },
      summary: 'Returns business items belonging to statutory instrument with ID.',
      tags: ['StatutoryInstrument'],
    }),
    validator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
