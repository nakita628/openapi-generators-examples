import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
            'application/json': { schema: resolver(type(DriverRaceProjectionSchema).array()) },
          },
          description: '',
        },
      },
      summary: 'Driver Race Projections (Entry List)',
    }),
    validator('param', type({ format: "'xml' | 'json'", raceid: 'string' })),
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
    validator('param', type({ format: "'xml' | 'json'", driverid: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/drivers',
    describeRoute({
      operationId: 'Drivers',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(DriverSchema).array()) } },
          description: '',
        },
      },
      summary: 'Drivers',
    }),
    validator('param', type({ format: "'xml' | 'json'" })),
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
    validator('param', type({ format: "'xml' | 'json'", raceid: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/races/:season',
    describeRoute({
      operationId: 'RacesSchedule',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(RaceSchema).array()) } },
          description: '',
        },
      },
      summary: 'Races / Schedule',
    }),
    validator('param', type({ format: "'xml' | 'json'", season: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/series',
    describeRoute({
      operationId: 'Series',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(SeriesSchema).array()) } },
          description: '',
        },
      },
      summary: 'Series',
    }),
    validator('param', type({ format: "'xml' | 'json'" })),
    (c) => { throw new Error('Not implemented') },
  )
