import { Elysia } from 'elysia'
import {
  EventSchema,
  PositionSchema,
  ReportStopsSchema,
  ReportSummarySchema,
  ReportTripsSchema,
} from '../../components/schemas'
import { ReportsModel } from './model'

export const reports = new Elysia()
  .model({
    Event: EventSchema,
    Position: PositionSchema,
    ReportStops: ReportStopsSchema,
    ReportSummary: ReportSummarySchema,
    ReportTrips: ReportTripsSchema,
  })
  .get('/reports/events', ({ query }) => { throw new Error('Not implemented') }, {
    query: ReportsModel.getReportsEventsQuery,
    response: { 200: ReportsModel.getReportsEventsResponse200 },
    detail: {
      tags: ['Reports'],
      summary: 'Fetch a list of Events within the time period for the Devices or Groups',
      description: 'At least one _deviceId_ or one _groupId_ must be passed',
      operationId: 'getReportsEvents',
    },
  })
  .get('/reports/route', ({ query }) => { throw new Error('Not implemented') }, {
    query: ReportsModel.getReportsRouteQuery,
    response: { 200: ReportsModel.getReportsRouteResponse200 },
    detail: {
      tags: ['Reports'],
      summary: 'Fetch a list of Positions within the time period for the Devices or Groups',
      description: 'At least one _deviceId_ or one _groupId_ must be passed',
      operationId: 'getReportsRoute',
    },
  })
  .get('/reports/stops', ({ query }) => { throw new Error('Not implemented') }, {
    query: ReportsModel.getReportsStopsQuery,
    response: { 200: ReportsModel.getReportsStopsResponse200 },
    detail: {
      tags: ['Reports'],
      summary: 'Fetch a list of ReportStops within the time period for the Devices or Groups',
      description: 'At least one _deviceId_ or one _groupId_ must be passed',
      operationId: 'getReportsStops',
    },
  })
  .get('/reports/summary', ({ query }) => { throw new Error('Not implemented') }, {
    query: ReportsModel.getReportsSummaryQuery,
    response: { 200: ReportsModel.getReportsSummaryResponse200 },
    detail: {
      tags: ['Reports'],
      summary: 'Fetch a list of ReportSummary within the time period for the Devices or Groups',
      description: 'At least one _deviceId_ or one _groupId_ must be passed',
      operationId: 'getReportsSummary',
    },
  })
  .get('/reports/trips', ({ query }) => { throw new Error('Not implemented') }, {
    query: ReportsModel.getReportsTripsQuery,
    response: { 200: ReportsModel.getReportsTripsResponse200 },
    detail: {
      tags: ['Reports'],
      summary: 'Fetch a list of ReportTrips within the time period for the Devices or Groups',
      description: 'At least one _deviceId_ or one _groupId_ must be passed',
      operationId: 'getReportsTrips',
    },
  })
