import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  CommitteesSchema,
  CommitteeDetailSchema,
  CommitteeBillsSchema,
  CommitteeReports2Schema,
  CommitteeNominations2Schema,
  CommitteeHouseCommunicationSchema,
  CommitteeSenateCommunicationSchema,
} from '../components'

export const committeeHandler = new Hono()
  .get(
    '/committee',
    describeRoute({
      operationId: 'getCommittees',
      tags: ['committee'],
      summary: 'Returns a list of congressional committees.',
      description: 'Returns a list of congressional committees.',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': { schema: resolver(CommitteesSchema) },
            'application/xml': { schema: resolver(CommitteesSchema) },
          },
        },
        '400': { description: 'Invalid status value' },
      },
    }),
    validator(
      'query',
      type({
        'format?': "'xml' | 'json'",
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'fromDateTime?': 'string',
        'toDateTime?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/committee/:chamber',
    describeRoute({
      operationId: 'getCommitteesByChamber',
      tags: ['committee'],
      summary: 'Returns a list of congressional committees filtered by the specified chamber.',
      description: 'Returns a list of congressional committees filtered by the specified chamber.',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': { schema: resolver(CommitteesSchema) },
            'application/xml': { schema: resolver(CommitteesSchema) },
          },
        },
        '400': { description: 'Invalid status value' },
      },
    }),
    validator('param', type({ chamber: "'house' | 'senate' | 'joint'" })),
    validator(
      'query',
      type({
        'format?': "'xml' | 'json'",
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'fromDateTime?': 'string',
        'toDateTime?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/committee/:congress',
    describeRoute({
      operationId: 'getCommitteesByCongress',
      tags: ['committee'],
      summary: 'Returns a list of congressional committees filtered by the specified congress.',
      description: 'Returns a list of congressional committees filtered by the specified congress.',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': { schema: resolver(CommitteesSchema) },
            'application/xml': { schema: resolver(CommitteesSchema) },
          },
        },
        '400': { description: 'Invalid status value' },
      },
    }),
    validator(
      'param',
      type({
        congress: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 119',
          ),
      }),
    ),
    validator(
      'query',
      type({
        'format?': "'xml' | 'json'",
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'fromDateTime?': 'string',
        'toDateTime?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/committee/:congress/:chamber',
    describeRoute({
      operationId: 'getCommitteesByCongressAndChamber',
      tags: ['committee'],
      summary:
        'Returns a list of congressional committees filtered by the specified congress and chamber.',
      description:
        'Returns a list of congressional committees filtered by the specified congress and chamber.',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': { schema: resolver(CommitteesSchema) },
            'application/xml': { schema: resolver(CommitteesSchema) },
          },
        },
        '400': { description: 'Invalid status value' },
      },
    }),
    validator(
      'param',
      type({
        congress: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 119',
          ),
        chamber: "'house' | 'senate' | 'joint'",
      }),
    ),
    validator(
      'query',
      type({
        'format?': "'xml' | 'json'",
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'fromDateTime?': 'string',
        'toDateTime?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/committee/:chamber/:committeeCode',
    describeRoute({
      operationId: 'getCommitteeByChamberAndCode',
      tags: ['committee'],
      summary: 'Returns detailed information for a specified congressional committee.',
      description: 'Returns detailed information for a specified congressional committee.',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': { schema: resolver(CommitteeDetailSchema) },
            'application/xml': { schema: resolver(CommitteeDetailSchema) },
          },
        },
        '400': { description: 'Invalid status value' },
      },
    }),
    validator('param', type({ chamber: "'house' | 'senate' | 'joint'", committeeCode: 'string' })),
    validator('query', type({ 'format?': "'xml' | 'json'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/committee/:congress/:chamber/:committeeCode',
    describeRoute({
      operationId: 'getCommitteeByCongressChamberAndCode',
      tags: ['committee'],
      summary:
        'Returns detailed information for a specified congressional committee filtered by the specified Congress.',
      description:
        'Returns detailed information for a specified congressional committee filtered by the specified Congress.',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': { schema: resolver(CommitteeDetailSchema) },
            'application/xml': { schema: resolver(CommitteeDetailSchema) },
          },
        },
        '400': { description: 'Invalid status value' },
      },
    }),
    validator(
      'param',
      type({
        congress: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 119',
          ),
        chamber: "'house' | 'senate' | 'joint'",
        committeeCode: 'string',
      }),
    ),
    validator('query', type({ 'format?': "'xml' | 'json'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/committee/:chamber/:committeeCode/bills',
    describeRoute({
      operationId: 'getCommitteeBills',
      tags: ['committee'],
      summary:
        'Returns the list of legislation associated with the specified congressional committee.',
      description:
        'Returns the list of legislation associated with the specified congressional committee.',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': { schema: resolver(CommitteeBillsSchema) },
            'application/xml': { schema: resolver(CommitteeBillsSchema) },
          },
        },
        '400': { description: 'Invalid status value' },
      },
    }),
    validator('param', type({ chamber: "'house' | 'senate' | 'joint'", committeeCode: 'string' })),
    validator(
      'query',
      type({
        'format?': "'xml' | 'json'",
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'fromDateTime?': 'string',
        'toDateTime?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/committee/:chamber/:committeeCode/reports',
    describeRoute({
      operationId: 'getCommitteeReportsByCommittee',
      tags: ['committee'],
      summary:
        'Returns the list of committee reports associated with a specified congressional committee.',
      description:
        'Returns the list of committee reports associated with a specified congressional committee.',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': { schema: resolver(CommitteeReports2Schema) },
            'application/xml': { schema: resolver(CommitteeReports2Schema) },
          },
        },
        '400': { description: 'Invalid status value' },
      },
    }),
    validator('param', type({ chamber: "'house' | 'senate' | 'joint'", committeeCode: 'string' })),
    validator(
      'query',
      type({
        'format?': "'xml' | 'json'",
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'fromDateTime?': 'string',
        'toDateTime?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/committee/:chamber/:committeeCode/nominations',
    describeRoute({
      operationId: 'getCommitteeNominations',
      tags: ['committee'],
      summary:
        'Returns the list of nominations associated with a specified congressional committee.',
      description:
        'Returns the list of nominations associated with a specified congressional committee.',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': { schema: resolver(CommitteeNominations2Schema) },
            'application/xml': { schema: resolver(CommitteeNominations2Schema) },
          },
        },
        '400': { description: 'Invalid status value' },
      },
    }),
    validator('param', type({ chamber: "'house' | 'senate' | 'joint'", committeeCode: 'string' })),
    validator(
      'query',
      type({
        'format?': "'xml' | 'json'",
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/committee/:chamber/:committeeCode/house-communication',
    describeRoute({
      operationId: 'getCommitteeHouseCommunications',
      tags: ['committee'],
      summary:
        'Returns the list of House communications associated with a specified congressional committee.',
      description:
        'Returns the list of House communications associated with a specified congressional committee.',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': { schema: resolver(CommitteeHouseCommunicationSchema) },
            'application/xml': { schema: resolver(CommitteeHouseCommunicationSchema) },
          },
        },
        '400': { description: 'Invalid status value' },
      },
    }),
    validator('param', type({ chamber: 'string', committeeCode: 'string' })),
    validator(
      'query',
      type({
        'format?': "'xml' | 'json'",
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/committee/:chamber/:committeeCode/senate-communication',
    describeRoute({
      operationId: 'getCommitteeSenateCommunications',
      tags: ['committee'],
      summary:
        'Returns the list of Senate communications associated with a specified congressional committee.',
      description:
        'Returns the list of Senate communications associated with a specified congressional committee.',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': { schema: resolver(CommitteeSenateCommunicationSchema) },
            'application/xml': { schema: resolver(CommitteeSenateCommunicationSchema) },
          },
        },
        '400': { description: 'Invalid status value' },
      },
    }),
    validator('param', type({ chamber: 'string', committeeCode: 'string' })),
    validator(
      'query',
      type({
        'format?': "'xml' | 'json'",
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
