import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const eventsHandler = new Hono().get(
  '/events',
  tbValidator(
    'query',
    Type.Object({
      format: Type.Optional(
        Type.Union([Type.Literal('json'), Type.Literal('xml')], { default: 'json' }),
      ),
      status: Type.Optional(
        Type.Union([Type.Literal('ALL'), Type.Literal('ACTIVE'), Type.Literal('ARCHIVED')], {
          default: 'ALL',
        }),
      ),
      severity: Type.Optional(Type.String({ default: 'MAJOR' })),
      jurisdiction: Type.Optional(Type.String({ default: 'drivebc.ca' })),
      event_type: Type.Optional(
        Type.Union(
          [
            Type.Literal('CONSTRUCTION'),
            Type.Literal('SPECIAL_EVENT'),
            Type.Literal('INCIDENT'),
            Type.Literal('WEATHER_CONDITION'),
            Type.Literal('ROAD_CONDITION'),
          ],
          { default: 'INCIDENT' },
        ),
      ),
      created: Type.Optional(Type.String({ default: '>2015-09-01T12:00:00Z' })),
      updated: Type.Optional(Type.String({ default: '>2015-09-01T12:00:00Z' })),
      road_name: Type.Optional(Type.String({ default: 'Highway 99' })),
      area_id: Type.Optional(Type.String({ default: 'drivebc.ca/1' })),
      bbox: Type.Optional(Type.String({ default: '-130,48,-116,60' })),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
