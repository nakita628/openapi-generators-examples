import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  IdReadOnlySchema,
  ResponseEnvelopeSchema,
  SpotGetSchema,
  SpotSetSchema,
  SpotSetCreateSchema,
  SpotSetUpdateSchema,
  SpotUpdateSchema,
  TimeCreatedSchema,
  TimeUpdatedSchema,
  _200OkPutResponse,
  OkPostResponse,
} from '../components'

export const spotsHandler = new Hono()
  .get(
    '/spots',
    describeRoute({
      operationId: 'getSpots',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type(ResponseEnvelopeSchema).and(type({ 'results?': type(SpotGetSchema).array() })),
              ),
            },
          },
          description: 'A JSON object containing a list of spots',
        },
      },
      summary: 'Get all spots',
      tags: ['spots'],
    }),
    validator(
      'query',
      type({
        'after?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'after_id?': 'string',
        'before?': 'string',
        'before_id?': 'string',
        'from?': 'string',
        'from_id?': 'string',
        'id_only?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'populate?': 'string',
        'results_only?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'select?': 'string',
        'sort?': 'string',
        'until?': 'string',
        'until_id?': 'string',
        'timeout_s?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'id?': IdReadOnlySchema,
        'time_created?': TimeCreatedSchema,
        'time_updated?': TimeUpdatedSchema,
        'is_online?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Whether or not this resource is actively connected to the Brain.'),
        'request_counter?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .describe('The total number of HTTP requests that this resource has done.'),
        'serial_number?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .describe(
            "This is the fixed and unique spot number. It's assigned during the production process and used to identify an individual device during its lifetime.",
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spots/:id',
    describeRoute({
      operationId: 'getSpotById',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SpotGetSchema) } },
          description: 'A JSON object containing the spot',
        },
      },
      summary: 'Get spot',
      tags: ['spots'],
    }),
    validator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/spots/:id',
    describeRoute({
      operationId: 'updateSpot',
      responses: { '200': _200OkPutResponse },
      summary: 'Update existing spot',
      tags: ['spots'],
    }),
    validator('param', type({ id: 'string' })),
    validator('json', SpotUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spots/:id/sets',
    describeRoute({
      operationId: 'getSpotSetsById',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SpotSetSchema) } },
          description: 'A JSON object containing the spotset',
        },
      },
      summary: 'Get spotsets',
      tags: ['spots'],
    }),
    validator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/spots/:id/sets',
    describeRoute({
      operationId: 'addSpotSet',
      responses: { '201': OkPostResponse },
      summary: 'Create spotset',
      tags: ['spots'],
    }),
    validator('param', type({ id: 'string' })),
    validator('json', SpotSetCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/spots/:id/sets/:setId',
    describeRoute({
      operationId: 'getSpotSetById',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SpotSetSchema) } },
          description: 'A JSON object containing the spotset',
        },
      },
      summary: 'Get spotset',
      tags: ['spots'],
    }),
    validator('param', type({ id: 'string', setId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/spots/:id/sets/:setId',
    describeRoute({
      operationId: 'updateSpotSet',
      responses: { '200': _200OkPutResponse },
      summary: 'Update existing spotset',
      tags: ['spots'],
    }),
    validator('param', type({ id: 'string', setId: 'string' })),
    validator('json', SpotSetUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
