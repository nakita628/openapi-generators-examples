import { Elysia } from 'elysia'
import { PausedIncidentReportsModel } from './model'

export const pausedIncidentReports = new Elysia()
  .get('/paused_incident_reports/alerts', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: PausedIncidentReportsModel.getPausedIncidentReportAlertsQuery,
    headers: PausedIncidentReportsModel.getPausedIncidentReportAlertsHeaders,
    response: {
      200: PausedIncidentReportsModel.getPausedIncidentReportAlertsResponse200,
      400: PausedIncidentReportsModel.getPausedIncidentReportAlertsResponse400,
      403: PausedIncidentReportsModel.getPausedIncidentReportAlertsResponse403,
      404: PausedIncidentReportsModel.getPausedIncidentReportAlertsResponse404,
      429: PausedIncidentReportsModel.getPausedIncidentReportAlertsResponse429,
      500: PausedIncidentReportsModel.getPausedIncidentReportAlertsResponse500,
    },
    detail: {
      tags: ['Paused Incident Reports'],
      summary: 'Get Paused Incident Reporting on Alerts',
      description:
        'Returns the 5 most recent alerts that were triggered after being paused and the 5 most recent alerts that were resolved after being paused for a given reporting period (maximum 6 months lookback period).  Note: This feature is currently available as part of the Event Intelligence package or Digital Operations plan only.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#paused-incident-reports)\n\nScoped OAuth requires: `incidents.read`\n',
      operationId: 'getPausedIncidentReportAlerts',
    },
  })
  .get('/paused_incident_reports/counts', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: PausedIncidentReportsModel.getPausedIncidentReportCountsQuery,
    headers: PausedIncidentReportsModel.getPausedIncidentReportCountsHeaders,
    response: {
      200: PausedIncidentReportsModel.getPausedIncidentReportCountsResponse200,
      400: PausedIncidentReportsModel.getPausedIncidentReportCountsResponse400,
      403: PausedIncidentReportsModel.getPausedIncidentReportCountsResponse403,
      404: PausedIncidentReportsModel.getPausedIncidentReportCountsResponse404,
      429: PausedIncidentReportsModel.getPausedIncidentReportCountsResponse429,
      500: PausedIncidentReportsModel.getPausedIncidentReportCountsResponse500,
    },
    detail: {
      tags: ['Paused Incident Reports'],
      summary: 'Get Paused Incident Reporting counts',
      description:
        'Returns reporting counts for paused Incident usage for a given reporting period (maximum 6 months lookback period).  Note: This feature is currently available as part of the Event Intelligence package or Digital Operations plan only.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#paused-incident-reports)\n\nScoped OAuth requires: `incidents.read`\n',
      operationId: 'getPausedIncidentReportCounts',
    },
  })
