import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  IncidentModifiedAtSchema,
  VideogameSlugSchema,
  Error400Response,
  Error401Response,
  Error403Response,
  Error404Response,
  Error422Response,
  IncidentsResponse,
} from '../components'

export const incidentsHandler = new Hono().get(
  '/incidents',
  describeRoute({
    description:
      ' Get the latest updates and additions.\n\nThis endpoint only provides the latest incident for an object. It does not keep track of previous incidents.',
    operationId: 'get_incidents',
    responses: {
      '200': IncidentsResponse,
      '400': Error400Response,
      '401': Error401Response,
      '403': Error403Response,
      '404': Error404Response,
      '422': Error422Response,
    },
    summary: 'List changes, additions and deletions',
    tags: ['Incidents'],
  }),
  validator(
    'query',
    z.object({
      page: z
        .union([
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(1),
            )
            .default(1),
          z.strictObject({
            number: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int().min(1),
              )
              .default(1)
              .exactOptional(),
            size: z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int().min(1).max(100),
              )
              .default(50)
              .exactOptional(),
          }),
        ])
        .exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .default(50)
        .exactOptional(),
      type: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.enum(['league', 'match', 'player', 'serie', 'team', 'tournament'])).min(1),
        )
        .exactOptional(),
      since: IncidentModifiedAtSchema.exactOptional(),
      videogame: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z
            .array(
              z
                .union([
                  z
                    .preprocess(
                      (val) =>
                        typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                          ? Number(val)
                          : val,
                      z.union([
                        z.literal(1),
                        z.literal(3),
                        z.literal(4),
                        z.literal(14),
                        z.literal(20),
                        z.literal(22),
                        z.literal(23),
                        z.literal(24),
                        z.literal(25),
                        z.literal(26),
                      ]),
                    )
                    .meta({ description: 'A videogame ID' }),
                  VideogameSlugSchema,
                ])
                .meta({ description: 'A videogame ID or slug' }),
            )
            .min(1),
        )
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
