import { Elysia, t } from 'elysia'
import {
  CollectionResponseForecastSubmissionEventForwardPagingSchema,
  ForecastSubmissionEventSchema,
  ForwardPagingSchema,
  NextPageSchema,
} from '../../components/schemas'
import { ForecastSubmissionsModel } from './model'

export const forecastSubmissions = new Elysia()
  .model({
    CollectionResponseForecastSubmissionEventForwardPaging:
      CollectionResponseForecastSubmissionEventForwardPagingSchema,
    ForecastSubmissionEvent: ForecastSubmissionEventSchema,
    ForwardPaging: ForwardPagingSchema,
    NextPage: NextPageSchema,
  })
  .get('/forecast-submissions/2026-09/events', ({ query }) => { throw new Error('Not implemented') }, {
    query: ForecastSubmissionsModel.getForecastSubmissions202609EventsQuery,
    response: { 200: 'CollectionResponseForecastSubmissionEventForwardPaging', default: t.Void() },
    detail: {
      tags: ['Basic'],
      summary: 'List events',
      description:
        'Retrieve a list of forecast submission events from your HubSpot account. This endpoint allows you to filter events by their occurrence date and paginate through results. Useful for tracking and analyzing forecast submissions over time.',
      operationId: 'get-/forecast-submissions/2026-09/events',
      security: [
        { oauth2: ['crm.schemas.forecasts.read'] },
        { oauth2: ['crm.objects.forecasts.read'] },
      ],
    },
  })
