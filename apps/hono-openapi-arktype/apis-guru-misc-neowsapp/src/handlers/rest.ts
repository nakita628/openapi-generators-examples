import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  NearEarthObjectSchema,
  NearEarthObjectListSchema,
  SentryImpactRiskObjectSchema,
  SentryObjectPagingDtoSchema,
  StatisticsSchema,
} from '../components'

export const restHandler = new Hono()
  .get(
    '/rest/v1/feed',
    describeRoute({
      deprecated: false,
      description:
        'Get a list of Near Earth Objects within a date range, The max range in one query is 7 days',
      operationId: 'retrieveNearEarthObjectFeed',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(NearEarthObjectListSchema) } },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary: 'Find Near Earth Objects by date',
      tags: ['feed'],
    }),
    validator(
      'query',
      type({
        'start_date?': 'string',
        'end_date?': 'string',
        'detailed?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/v1/feed/today',
    describeRoute({
      deprecated: false,
      description: 'Get a list of Near Earth Objects for today',
      operationId: 'retrieveNEOFeedToday',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(NearEarthObjectListSchema) } },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary: 'Find Near Earth Objects for today',
      tags: ['feed'],
    }),
    validator(
      'query',
      type({
        'detailed?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/v1/neo/browse',
    describeRoute({
      deprecated: false,
      description: 'Retieve a paginated list of Near Earth Objects',
      operationId: 'browseNearEarthObjects',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(NearEarthObjectSchema) } },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary: 'Browse the Near Earth Objects service',
      tags: ['neo'],
    }),
    validator(
      'query',
      type({
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/v1/neo/sentry',
    describeRoute({
      deprecated: false,
      description: 'Retrieves Near Earth Objects listed in the NASA sentry data set',
      operationId: 'retrieveSentryRiskData',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SentryObjectPagingDtoSchema) } },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary: 'Retrieve Sentry (Impact Risk ) Near Earth Objects',
      tags: ['neosentry'],
    }),
    validator(
      'query',
      type({
        'is_active?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/v1/neo/sentry/:asteroid_id',
    describeRoute({
      deprecated: false,
      description: 'Retrieves Sentry Near Earth Object by ID',
      operationId: 'retrieveSentryRiskDataById',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SentryImpactRiskObjectSchema) } },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary: 'Retrieve Sentry (Impact Risk ) Near Earth Objectby ID ',
      tags: ['neosentry'],
    }),
    validator('param', type({ asteroid_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/v1/neo/:asteroid_id',
    describeRoute({
      deprecated: false,
      description: 'Retrieve a Near Earth Objects with a given id',
      operationId: 'retrieveNearEarthObjectById',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(NearEarthObjectSchema) } },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary: 'Find Near Earth Objects by id',
      tags: ['neo'],
    }),
    validator('param', type({ asteroid_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/v1/stats',
    describeRoute({
      deprecated: false,
      description: 'retrieveCurrentNeoStatistics',
      operationId: 'retrieveCurrentNeoStatistics',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(StatisticsSchema) } },
          description: 'OK',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary: 'Get the Near Earth Object data set totals',
      tags: ['stats'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
