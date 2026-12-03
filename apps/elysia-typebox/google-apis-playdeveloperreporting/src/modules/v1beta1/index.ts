import { Elysia } from 'elysia'
import {
  GooglePlayDeveloperReportingV1beta1AnomalySchema,
  GooglePlayDeveloperReportingV1beta1DecimalConfidenceIntervalSchema,
  GooglePlayDeveloperReportingV1beta1DimensionValueSchema,
  GooglePlayDeveloperReportingV1beta1ErrorIssueSchema,
  GooglePlayDeveloperReportingV1beta1ErrorReportSchema,
  GooglePlayDeveloperReportingV1beta1FreshnessInfoSchema,
  GooglePlayDeveloperReportingV1beta1FreshnessInfoFreshnessSchema,
  GooglePlayDeveloperReportingV1beta1ListAnomaliesResponseSchema,
  GooglePlayDeveloperReportingV1beta1MetricValueSchema,
  GooglePlayDeveloperReportingV1beta1SearchErrorIssuesResponseSchema,
  GooglePlayDeveloperReportingV1beta1SearchErrorReportsResponseSchema,
  GooglePlayDeveloperReportingV1beta1StuckBackgroundWakelockRateMetricSetSchema,
  GooglePlayDeveloperReportingV1beta1TimelineSpecSchema,
  GoogleTypeDateTimeSchema,
  GoogleTypeDecimalSchema,
  GoogleTypeTimeZoneSchema,
} from '../../components/schemas'
import { V1beta1Model } from './model'

export const v1beta1 = new Elysia()
  .model({
    GooglePlayDeveloperReportingV1beta1Anomaly: GooglePlayDeveloperReportingV1beta1AnomalySchema,
    GooglePlayDeveloperReportingV1beta1DecimalConfidenceInterval:
      GooglePlayDeveloperReportingV1beta1DecimalConfidenceIntervalSchema,
    GooglePlayDeveloperReportingV1beta1DimensionValue:
      GooglePlayDeveloperReportingV1beta1DimensionValueSchema,
    GooglePlayDeveloperReportingV1beta1ErrorIssue:
      GooglePlayDeveloperReportingV1beta1ErrorIssueSchema,
    GooglePlayDeveloperReportingV1beta1ErrorReport:
      GooglePlayDeveloperReportingV1beta1ErrorReportSchema,
    GooglePlayDeveloperReportingV1beta1FreshnessInfo:
      GooglePlayDeveloperReportingV1beta1FreshnessInfoSchema,
    GooglePlayDeveloperReportingV1beta1FreshnessInfoFreshness:
      GooglePlayDeveloperReportingV1beta1FreshnessInfoFreshnessSchema,
    GooglePlayDeveloperReportingV1beta1ListAnomaliesResponse:
      GooglePlayDeveloperReportingV1beta1ListAnomaliesResponseSchema,
    GooglePlayDeveloperReportingV1beta1MetricValue:
      GooglePlayDeveloperReportingV1beta1MetricValueSchema,
    GooglePlayDeveloperReportingV1beta1SearchErrorIssuesResponse:
      GooglePlayDeveloperReportingV1beta1SearchErrorIssuesResponseSchema,
    GooglePlayDeveloperReportingV1beta1SearchErrorReportsResponse:
      GooglePlayDeveloperReportingV1beta1SearchErrorReportsResponseSchema,
    GooglePlayDeveloperReportingV1beta1StuckBackgroundWakelockRateMetricSet:
      GooglePlayDeveloperReportingV1beta1StuckBackgroundWakelockRateMetricSetSchema,
    GooglePlayDeveloperReportingV1beta1TimelineSpec:
      GooglePlayDeveloperReportingV1beta1TimelineSpecSchema,
    GoogleTypeDateTime: GoogleTypeDateTimeSchema,
    GoogleTypeDecimal: GoogleTypeDecimalSchema,
    GoogleTypeTimeZone: GoogleTypeTimeZoneSchema,
  })
  .get('/v1beta1/:parent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.playdeveloperreportingVitalsStuckbackgroundwakelockrateGetParams,
    query: V1beta1Model.playdeveloperreportingVitalsStuckbackgroundwakelockrateGetQuery,
    response: { 200: 'GooglePlayDeveloperReportingV1beta1StuckBackgroundWakelockRateMetricSet' },
    detail: {
      tags: ['vitals'],
      description: 'Describes the properties of the metric set.',
      operationId: 'playdeveloperreporting.vitals.stuckbackgroundwakelockrate.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/playdeveloperreporting'],
          Oauth2c: ['https://www.googleapis.com/auth/playdeveloperreporting'],
        },
      ],
    },
  })
  .get('/v1beta1/:parent/anomalies', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.playdeveloperreportingAnomaliesListParams,
    query: V1beta1Model.playdeveloperreportingAnomaliesListQuery,
    response: { 200: 'GooglePlayDeveloperReportingV1beta1ListAnomaliesResponse' },
    detail: {
      tags: ['anomalies'],
      description: 'Lists anomalies in any of the datasets.',
      operationId: 'playdeveloperreporting.anomalies.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/playdeveloperreporting'],
          Oauth2c: ['https://www.googleapis.com/auth/playdeveloperreporting'],
        },
      ],
    },
  })
  .get('/v1beta1/:parent/errorIssues:search', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.playdeveloperreportingVitalsErrorsIssuesSearchParams,
    query: V1beta1Model.playdeveloperreportingVitalsErrorsIssuesSearchQuery,
    response: { 200: 'GooglePlayDeveloperReportingV1beta1SearchErrorIssuesResponse' },
    detail: {
      tags: ['vitals'],
      description: 'Searches all error issues in which reports have been grouped.',
      operationId: 'playdeveloperreporting.vitals.errors.issues.search',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/playdeveloperreporting'],
          Oauth2c: ['https://www.googleapis.com/auth/playdeveloperreporting'],
        },
      ],
    },
  })
  .get('/v1beta1/:parent/errorReports:search', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.playdeveloperreportingVitalsErrorsReportsSearchParams,
    query: V1beta1Model.playdeveloperreportingVitalsErrorsReportsSearchQuery,
    response: { 200: 'GooglePlayDeveloperReportingV1beta1SearchErrorReportsResponse' },
    detail: {
      tags: ['vitals'],
      description: 'Searches all error reports received for an app.',
      operationId: 'playdeveloperreporting.vitals.errors.reports.search',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/playdeveloperreporting'],
          Oauth2c: ['https://www.googleapis.com/auth/playdeveloperreporting'],
        },
      ],
    },
  })
