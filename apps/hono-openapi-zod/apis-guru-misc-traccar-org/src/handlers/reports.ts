import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  EventSchema,
  PositionSchema,
  ReportStopsSchema,
  ReportSummarySchema,
  ReportTripsSchema,
} from '../components'

export const reportsHandler = new Hono()
  .get(
    '/reports/events',
    describeRoute({
      description: 'At least one _deviceId_ or one _groupId_ must be passed',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.array(EventSchema)) },
            'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet': {
              schema: resolver(z.array(EventSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Fetch a list of Events within the time period for the Devices or Groups',
      tags: ['Reports'],
    }),
    validator(
      'query',
      z.object({
        deviceId: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              ),
            ),
          )
          .exactOptional(),
        groupId: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              ),
            ),
          )
          .exactOptional(),
        type: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        from: z.iso.datetime({ offset: true }),
        to: z.iso.datetime({ offset: true }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/reports/route',
    describeRoute({
      description: 'At least one _deviceId_ or one _groupId_ must be passed',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.array(PositionSchema)) },
            'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet': {
              schema: resolver(z.array(PositionSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Fetch a list of Positions within the time period for the Devices or Groups',
      tags: ['Reports'],
    }),
    validator(
      'query',
      z.object({
        deviceId: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              ),
            ),
          )
          .exactOptional(),
        groupId: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              ),
            ),
          )
          .exactOptional(),
        from: z.iso.datetime({ offset: true }),
        to: z.iso.datetime({ offset: true }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/reports/stops',
    describeRoute({
      description: 'At least one _deviceId_ or one _groupId_ must be passed',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.array(ReportStopsSchema)) },
            'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet': {
              schema: resolver(z.array(ReportStopsSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Fetch a list of ReportStops within the time period for the Devices or Groups',
      tags: ['Reports'],
    }),
    validator(
      'query',
      z.object({
        deviceId: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              ),
            ),
          )
          .exactOptional(),
        groupId: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              ),
            ),
          )
          .exactOptional(),
        from: z.iso.datetime({ offset: true }),
        to: z.iso.datetime({ offset: true }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/reports/summary',
    describeRoute({
      description: 'At least one _deviceId_ or one _groupId_ must be passed',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.array(ReportSummarySchema)) },
            'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet': {
              schema: resolver(z.array(ReportSummarySchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Fetch a list of ReportSummary within the time period for the Devices or Groups',
      tags: ['Reports'],
    }),
    validator(
      'query',
      z.object({
        deviceId: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              ),
            ),
          )
          .exactOptional(),
        groupId: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              ),
            ),
          )
          .exactOptional(),
        from: z.iso.datetime({ offset: true }),
        to: z.iso.datetime({ offset: true }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/reports/trips',
    describeRoute({
      description: 'At least one _deviceId_ or one _groupId_ must be passed',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(z.array(ReportTripsSchema)) },
            'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet': {
              schema: resolver(z.array(ReportTripsSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Fetch a list of ReportTrips within the time period for the Devices or Groups',
      tags: ['Reports'],
    }),
    validator(
      'query',
      z.object({
        deviceId: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              ),
            ),
          )
          .exactOptional(),
        groupId: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              ),
            ),
          )
          .exactOptional(),
        from: z.iso.datetime({ offset: true }),
        to: z.iso.datetime({ offset: true }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
