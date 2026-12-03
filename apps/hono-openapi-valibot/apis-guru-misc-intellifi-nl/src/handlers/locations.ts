import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  IdReadOnlySchema,
  LabelSchema,
  LocationSchema,
  ResponseEnvelopeSchema,
  TimeCreatedSchema,
  TimeUpdatedSchema,
  _200OkDeleteResponse,
  _200OkPutResponse,
  OkPostResponse,
} from '../components'

export const locationsHandler = new Hono()
  .get(
    '/locations',
    describeRoute({
      operationId: 'getLocations',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                v.intersect([
                  ResponseEnvelopeSchema,
                  v.partial(v.object({ results: v.array(LocationSchema) })),
                ]),
              ),
            },
          },
          description: 'A JSON object containing a list of locations',
        },
      },
      summary: 'Get all locations',
      tags: ['locations'],
    }),
    validator(
      'query',
      v.object({
        after: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        after_id: v.optional(v.string()),
        before: v.optional(v.string()),
        before_id: v.optional(v.string()),
        from: v.optional(v.string()),
        from_id: v.optional(v.string()),
        id_only: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        populate: v.optional(v.string()),
        results_only: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        select: v.optional(v.string()),
        sort: v.optional(v.string(), '-id'),
        until: v.optional(v.string()),
        until_id: v.optional(v.string()),
        timeout_s: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        id: v.optional(IdReadOnlySchema),
        time_created: v.optional(TimeCreatedSchema),
        time_updated: v.optional(TimeUpdatedSchema),
        label: v.optional(LabelSchema),
        metadata: v.optional(v.string()),
        text: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/locations',
    describeRoute({
      operationId: 'addLocation',
      responses: { '201': OkPostResponse },
      summary: 'Create location',
      tags: ['locations'],
    }),
    validator('json', LocationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/locations/:id',
    describeRoute({
      operationId: 'getLocationById',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LocationSchema) } },
          description: 'A JSON object containing the location',
        },
      },
      summary: 'Get location',
      tags: ['locations'],
    }),
    validator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/locations/:id',
    describeRoute({
      operationId: 'updateLocation',
      responses: { '200': _200OkPutResponse },
      summary: 'Update existing location',
      tags: ['locations'],
    }),
    validator('param', v.object({ id: v.string() })),
    validator('json', LocationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/locations/:id',
    describeRoute({
      operationId: 'deleteLocation',
      responses: { '200': _200OkDeleteResponse },
      summary: 'Delete location',
      tags: ['locations'],
    }),
    validator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
