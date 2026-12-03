import { Elysia } from 'elysia'
import {
  GoogleMapsPlayablelocationsV3LogPlayerReportsRequestSchema,
  GoogleMapsPlayablelocationsV3LogPlayerReportsResponseSchema,
  GoogleMapsPlayablelocationsV3PlayerReportSchema,
  GoogleMapsUnityClientInfoSchema,
} from '../../components/schemas'
import { V3LogplayerreportsModel } from './model'

export const v3Logplayerreports = new Elysia()
  .model({
    GoogleMapsPlayablelocationsV3LogPlayerReportsRequest:
      GoogleMapsPlayablelocationsV3LogPlayerReportsRequestSchema,
    GoogleMapsPlayablelocationsV3LogPlayerReportsResponse:
      GoogleMapsPlayablelocationsV3LogPlayerReportsResponseSchema,
    GoogleMapsPlayablelocationsV3PlayerReport: GoogleMapsPlayablelocationsV3PlayerReportSchema,
    GoogleMapsUnityClientInfo: GoogleMapsUnityClientInfoSchema,
  })
  .post('/v3:logPlayerReports', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V3LogplayerreportsModel.playablelocationsLogPlayerReportsQuery,
    body: 'GoogleMapsPlayablelocationsV3LogPlayerReportsRequest',
    response: { 200: 'GoogleMapsPlayablelocationsV3LogPlayerReportsResponse' },
    detail: {
      tags: ['v3'],
      description:
        'Logs bad playable location reports submitted by players. Reports are not partially saved; either all reports are saved and this request succeeds, or no reports are saved, and this request fails.',
      operationId: 'playablelocations.logPlayerReports',
    },
  })
