import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
            'application/json': { schema: resolver(z.array(DriverRaceProjectionSchema)) },
          },
          description: '',
        },
      },
      summary: 'Driver Race Projections (Entry List)',
    }),
    validator(
      'param',
      z.object({ format: z.enum(['xml', 'json']).default('xml'), raceid: z.string() }),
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
      z.object({ format: z.enum(['xml', 'json']).default('xml'), driverid: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/drivers',
    describeRoute({
      operationId: 'Drivers',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(DriverSchema)) } },
          description: '',
        },
      },
      summary: 'Drivers',
    }),
    validator('param', z.object({ format: z.enum(['xml', 'json']).default('xml') })),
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
      z.object({ format: z.enum(['xml', 'json']).default('xml'), raceid: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/races/:season',
    describeRoute({
      operationId: 'RacesSchedule',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(RaceSchema)) } },
          description: '',
        },
      },
      summary: 'Races / Schedule',
    }),
    validator(
      'param',
      z.object({ format: z.enum(['xml', 'json']).default('xml'), season: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:format/series',
    describeRoute({
      operationId: 'Series',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(SeriesSchema)) } },
          description: '',
        },
      },
      summary: 'Series',
    }),
    validator('param', z.object({ format: z.enum(['xml', 'json']).default('xml') })),
    (c) => { throw new Error('Not implemented') },
  )
