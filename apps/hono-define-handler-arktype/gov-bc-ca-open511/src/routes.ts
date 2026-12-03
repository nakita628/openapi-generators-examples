import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const getAreasHandler = defineHandler({
  query: { '~standard': type({ 'format?': "'json' | 'xml'" })['~standard'] },
})

export const getEventsHandler = defineHandler({
  query: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const getJurisdictionHandler = defineHandler({
  query: { '~standard': type({ 'format?': "'json' | 'xml'" })['~standard'] },
})

export const getJurisdictiongeographyHandler = defineHandler({
  query: { '~standard': type({ 'format?': "'json' | 'xml'" })['~standard'] },
})
