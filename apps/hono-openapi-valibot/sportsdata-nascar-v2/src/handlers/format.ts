import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  DriverSchema,
  DriverRaceProjectionSchema,
  RaceSchema,
  RaceResultSchema,
  SeriesSchema,
} from '../components'

export const formatHandler = new Hono()
  .get(
    '/:format/DriverRaceProjections/:raceid',
    describeRoute({
      operationId: 'DriverRaceProjectionsEntryList',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(v.array(DriverRaceProjectionSchema)) },
          },
          description: '',
        },
      },
      summary: 'Driver Race Projections (Entry List)',
    }),
    validator(
      'param',
      v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml'), raceid: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/driver/:driverid',
    describeRoute({
      operationId: 'DriverDetails',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DriverSchema) } },
          description: '',
        },
      },
      summary: 'Driver Details',
    }),
    validator(
      'param',
      v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml'), driverid: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/drivers',
    describeRoute({
      operationId: 'Drivers',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(DriverSchema)) } },
          description: '',
        },
      },
      summary: 'Drivers',
    }),
    validator('param', v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/raceresult/:raceid',
    describeRoute({
      operationId: 'RaceResults',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(RaceResultSchema) } },
          description: '',
        },
      },
      summary: 'Race Results',
    }),
    validator(
      'param',
      v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml'), raceid: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/races/:season',
    describeRoute({
      operationId: 'RacesSchedule',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(RaceSchema)) } },
          description: '',
        },
      },
      summary: 'Races / Schedule',
    }),
    validator(
      'param',
      v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml'), season: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/series',
    describeRoute({
      operationId: 'Series',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(SeriesSchema)) } },
          description: '',
        },
      },
      summary: 'Series',
    }),
    validator('param', v.object({ format: v.optional(v.picklist(['xml', 'json']), 'xml') })),
    (c) => { throw new Error('Not implemented') },
  )
