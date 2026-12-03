import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'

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
    v.object({
      format: v.optional(v.picklist(['json', 'xml']), 'json'),
      status: v.optional(v.picklist(['ALL', 'ACTIVE', 'ARCHIVED']), 'ALL'),
      severity: v.optional(v.string(), 'MAJOR'),
      jurisdiction: v.optional(v.string(), 'drivebc.ca'),
      event_type: v.optional(
        v.picklist([
          'CONSTRUCTION',
          'SPECIAL_EVENT',
          'INCIDENT',
          'WEATHER_CONDITION',
          'ROAD_CONDITION',
        ]),
        'INCIDENT',
      ),
      created: v.optional(v.string(), '>2015-09-01T12:00:00Z'),
      updated: v.optional(v.string(), '>2015-09-01T12:00:00Z'),
      road_name: v.optional(v.string(), 'Highway 99'),
      area_id: v.optional(v.string(), 'drivebc.ca/1'),
      bbox: v.optional(v.string(), '-130,48,-116,60'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
