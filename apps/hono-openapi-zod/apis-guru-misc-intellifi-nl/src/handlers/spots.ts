import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
                z.intersection(
                  ResponseEnvelopeSchema,
                  z.object({ results: z.array(SpotGetSchema).exactOptional() }),
                ),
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
        is_online: z
          .stringbool()
          .meta({
            description: 'Whether or not this resource is actively connected to the Brain.',
            examples: [true],
            readOnly: true,
          })
          .exactOptional(),
        request_counter: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({
            description: 'The total number of HTTP requests that this resource has done.',
            examples: [73807],
            readOnly: true,
          })
          .exactOptional(),
        serial_number: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({
            description:
              "This is the fixed and unique spot number. It's assigned during the production process and used to identify an individual device during its lifetime.",
            examples: [1337],
            readOnly: true,
          })
          .exactOptional(),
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
    validator('param', z.object({ id: z.string() })),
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
    validator('param', z.object({ id: z.string() })),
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
    validator('param', z.object({ id: z.string() })),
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
    validator('param', z.object({ id: z.string() })),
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
    validator('param', z.object({ id: z.string(), setId: z.string() })),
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
    validator('param', z.object({ id: z.string(), setId: z.string() })),
    validator('json', SpotSetUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
