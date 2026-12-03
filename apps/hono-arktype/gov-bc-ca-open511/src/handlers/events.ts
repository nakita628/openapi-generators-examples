import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const eventsHandler = new Hono().get(
  '/events',
  sValidator(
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
