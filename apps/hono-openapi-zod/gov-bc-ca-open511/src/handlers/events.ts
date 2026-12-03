import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'

export const eventsHandler = new Hono().get(
  '/events',
  describeRoute({
    description:
      'The events resource provides information about road events (e.g. accidents, construction, special events). The response is a list of event elements matching the filtering parameters if any are provided. ',
    responses: { '200': { description: 'List of packages' } },
    summary: 'Lists road events',
    tags: ['resources'],
  }),
  validator(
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
