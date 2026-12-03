import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'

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
    type({
      'format?': "'json' | 'xml'",
      'status?': "'ALL' | 'ACTIVE' | 'ARCHIVED'",
      'severity?': 'string',
      'jurisdiction?': 'string',
      'event_type?':
        "'CONSTRUCTION' | 'SPECIAL_EVENT' | 'INCIDENT' | 'WEATHER_CONDITION' | 'ROAD_CONDITION'",
      'created?': 'string',
      'updated?': 'string',
      'road_name?': 'string',
      'area_id?': 'string',
      'bbox?': 'string',
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
