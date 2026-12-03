import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  IdReadOnlySchema,
  KeyValuePairSchema,
  KeyValuePairUpdateSchema,
  ResponseEnvelopeSchema,
  TimeCreatedSchema,
  TimeUpdatedSchema,
  _200OkDeleteResponse,
  _200OkPutResponse,
  OkPostResponse,
} from '../components'

export const kvpairsHandler = new Hono()
  .get(
    '/kvpairs',
    describeRoute({
      operationId: 'getKvPairs',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type(ResponseEnvelopeSchema).and(
                  type({ 'results?': type(KeyValuePairSchema).array() }),
                ),
              ),
            },
          },
          description: 'A JSON object containing a list of key-value pairs',
        },
      },
      summary: 'Get all key-value pairs',
      tags: ['kvpairs'],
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
        'kv_key?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/kvpairs',
    describeRoute({
      operationId: 'addKvPairs',
      responses: { '201': OkPostResponse },
      summary: 'Create key-value pair',
      tags: ['kvpairs'],
    }),
    validator('json', KeyValuePairSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/kvpairs/:id',
    describeRoute({
      operationId: 'getKvPairsById',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(KeyValuePairSchema) } },
          description: 'A JSON object containing the subscription',
        },
      },
      summary: 'Get key-value pair',
      tags: ['kvpairs'],
    }),
    validator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/kvpairs/:id',
    describeRoute({
      operationId: 'updateKvPair',
      responses: { '200': _200OkPutResponse },
      summary: 'Update existing Key-value pair',
      tags: ['kvpairs'],
    }),
    validator('param', type({ id: 'string' })),
    validator('json', KeyValuePairUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/kvpairs/:id',
    describeRoute({
      operationId: 'deleteKvPair',
      responses: { '200': _200OkDeleteResponse },
      summary: 'Delete key-value pair',
      tags: ['kvpairs'],
    }),
    validator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
