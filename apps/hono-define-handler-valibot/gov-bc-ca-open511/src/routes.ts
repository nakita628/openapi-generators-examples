import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const getAreasHandler = defineHandler({
  query: v.object({ format: v.optional(v.picklist(['json', 'xml']), 'json') }),
})

export const getEventsHandler = defineHandler({
  query: v.object({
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
})

export const getJurisdictionHandler = defineHandler({
  query: v.object({ format: v.optional(v.picklist(['json', 'xml']), 'json') }),
})

export const getJurisdictiongeographyHandler = defineHandler({
  query: v.object({ format: v.optional(v.picklist(['json', 'xml']), 'json') }),
})
