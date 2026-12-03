import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
                z.intersection(
                  ResponseEnvelopeSchema,
                  z.object({ results: z.array(KeyValuePairSchema).exactOptional() }),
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
      z.object({
        after: z.iso.datetime({ offset: true }).exactOptional(),
        after_id: z.string().exactOptional(),
        before: z.string().exactOptional(),
        before_id: z.string().exactOptional(),
        from: z.string().exactOptional(),
        from_id: z.string().exactOptional(),
        id_only: z.stringbool().default(false).exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        populate: z.string().exactOptional(),
        results_only: z.stringbool().default(false).exactOptional(),
        select: z.string().exactOptional(),
        sort: z.string().default('-id').exactOptional(),
        until: z.string().exactOptional(),
        until_id: z.string().exactOptional(),
        timeout_s: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        id: IdReadOnlySchema.exactOptional(),
        time_created: TimeCreatedSchema.exactOptional(),
        time_updated: TimeUpdatedSchema.exactOptional(),
        kv_key: z.string().exactOptional(),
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
    validator('param', z.object({ id: z.string() })),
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
    validator('param', z.object({ id: z.string() })),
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
    validator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
