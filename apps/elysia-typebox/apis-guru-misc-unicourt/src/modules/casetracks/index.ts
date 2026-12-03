import { Elysia } from 'elysia'
import {
  CaseTrackListResponseSchema,
  CaseTrackPreviewSchema,
  CaseUpdatePacerOptionsResponseSchema,
  ExceptionSchema,
  LastTrackedDetailsSchema,
  ScheduleSchema,
} from '../../components/schemas'
import { CasetracksModel } from './model'

export const casetracks = new Elysia()
  .model({
    CaseTrackListResponse: CaseTrackListResponseSchema,
    CaseTrackPreview: CaseTrackPreviewSchema,
    CaseUpdatePacerOptionsResponse: CaseUpdatePacerOptionsResponseSchema,
    Exception: ExceptionSchema,
    LastTrackedDetails: LastTrackedDetailsSchema,
    Schedule: ScheduleSchema,
  })
  .get('/caseTracks', ({ query }) => { throw new Error('Not implemented') }, {
    query: CasetracksModel.getCaseTracksQuery,
    response: { 200: 'CaseTrackListResponse', 400: 'Exception', 500: 'Exception' },
    detail: {
      tags: ['Case Tracking API'],
      summary: 'Get Case Track list.',
      description: 'Retrieve a list of all tracked cases.',
      operationId: 'getCaseTracks',
      security: [{ bearerAuth: [] }],
    },
  })
