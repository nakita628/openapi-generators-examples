import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const eventsHandler = new Hono().get(
  '/events',
  sValidator(
    'query',
    z.object({
      format: z.enum(['json', 'xml']).default('json').exactOptional(),
      status: z.enum(['ALL', 'ACTIVE', 'ARCHIVED']).default('ALL').exactOptional(),
      severity: z.string().default('MAJOR').exactOptional(),
      jurisdiction: z.string().default('drivebc.ca').exactOptional(),
      event_type: z
        .enum(['CONSTRUCTION', 'SPECIAL_EVENT', 'INCIDENT', 'WEATHER_CONDITION', 'ROAD_CONDITION'])
        .default('INCIDENT')
        .exactOptional(),
      created: z.string().default('>2015-09-01T12:00:00Z').exactOptional(),
      updated: z.string().default('>2015-09-01T12:00:00Z').exactOptional(),
      road_name: z.string().default('Highway 99').exactOptional(),
      area_id: z.string().default('drivebc.ca/1').exactOptional(),
      bbox: z.string().default('-130,48,-116,60').exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
