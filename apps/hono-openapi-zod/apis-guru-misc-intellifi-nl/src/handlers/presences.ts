import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  IdReadOnlySchema,
  PresenceSchema,
  ProximitySchema,
  ResponseEnvelopeSchema,
  TechnologySchema,
  TimeCreatedSchema,
  TimeUpdatedSchema,
} from '../components'

export const presencesHandler = new Hono()
  .get(
    '/presences',
    describeRoute({
      operationId: 'getPresences',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.intersection(
                  ResponseEnvelopeSchema,
                  z.object({ results: z.array(PresenceSchema).exactOptional() }),
                ),
              ),
            },
          },
          description: 'A JSON object containing a list of presences',
        },
      },
      summary: 'Get all presences',
      tags: ['presences'],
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
        item: IdReadOnlySchema.exactOptional(),
        location: IdReadOnlySchema.exactOptional(),
        proximity: ProximitySchema.exactOptional(),
        technology: TechnologySchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/presences/:id',
    describeRoute({
      operationId: 'getPresenceById',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PresenceSchema) } },
          description: 'A JSON object containing the presence',
        },
      },
      summary: 'Get presence',
      tags: ['presences'],
    }),
    validator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
