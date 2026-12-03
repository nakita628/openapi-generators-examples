import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    validator('param', type({ id: 'string' })),
    validator('query', type({ 'LaidPaper?': LaidPaperTypeSchema })),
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
    validator('param', type({ id: 'string' })),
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
      type({
        'Name?': 'string',
        'RecommendedForProcedureChange?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'DepartmentId?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2147483647',
          ),
        'LayingBodyId?': type('string').and(/^[a-zA-Z0-9]{8}$/),
        'Skip?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 2147483647',
          ),
        'Take?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 2147483647',
          ),
      }),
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
    validator('param', type({ id: 'string' })),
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
    validator('param', type({ id: 'string' })),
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
      type({
        'Name?': 'string',
        'StatutoryInstrumentType?': StatutoryInstrumentTypeSchema,
        'ScheduledDebate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'MotionToStop?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'ConcernsRaisedByCommittee?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'ParliamentaryProcessConcluded?': ParliamentaryProcessSchema,
        'DepartmentId?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2147483647',
          ),
        'LayingBodyId?': type('string').and(/^[a-zA-Z0-9]{8}$/),
        'House?': HouseSchema,
        'Skip?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 2147483647',
          ),
        'Take?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 2147483647',
          ),
      }),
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
    validator('param', type({ id: 'string' })),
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
    validator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
