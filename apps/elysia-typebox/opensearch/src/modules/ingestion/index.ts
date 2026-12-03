import { Elysia } from 'elysia'
import {
  CommonErrorCauseSchema,
  CommonShardSearchFailureSchema,
  CommonShardStatisticsSchema,
  CommonStringOrStringArraySchema,
  CommonUintSchema,
  IngestionCommonErrorPolicySchema,
  IngestionCommonGetIngestionStateResponseSchema,
  IngestionCommonIngestionStateShardFailureSchema,
  IngestionCommonPauseIngestionResponseSchema,
  IngestionCommonPollerStateSchema,
  IngestionCommonResetModeSchema,
  IngestionCommonResetSettingsSchema,
  IngestionCommonResumeIngestionRequestSchema,
  IngestionCommonResumeIngestionResponseSchema,
  IngestionCommonShardIngestionStateSchema,
} from '../../components/schemas'
import { IngestionModel } from './model'

export const ingestion = new Elysia()
  .model({
    CommonErrorCause: CommonErrorCauseSchema,
    CommonShardSearchFailure: CommonShardSearchFailureSchema,
    CommonShardStatistics: CommonShardStatisticsSchema,
    CommonStringOrStringArray: CommonStringOrStringArraySchema,
    CommonUint: CommonUintSchema,
    IngestionCommonErrorPolicy: IngestionCommonErrorPolicySchema,
    IngestionCommonGetIngestionStateResponse: IngestionCommonGetIngestionStateResponseSchema,
    IngestionCommonIngestionStateShardFailure: IngestionCommonIngestionStateShardFailureSchema,
    IngestionCommonPauseIngestionResponse: IngestionCommonPauseIngestionResponseSchema,
    IngestionCommonPollerState: IngestionCommonPollerStateSchema,
    IngestionCommonResetMode: IngestionCommonResetModeSchema,
    IngestionCommonResetSettings: IngestionCommonResetSettingsSchema,
    IngestionCommonResumeIngestionRequest: IngestionCommonResumeIngestionRequestSchema,
    IngestionCommonResumeIngestionResponse: IngestionCommonResumeIngestionResponseSchema,
    IngestionCommonShardIngestionState: IngestionCommonShardIngestionStateSchema,
  })
  .post('/:alias/ingestion/_pause', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: IngestionModel.ingestionPause0Params,
    query: IngestionModel.ingestionPause0Query,
    response: { 200: 'IngestionCommonPauseIngestionResponse' },
    detail: {
      tags: [],
      summary: 'Pause streaming ingestion for the given index.',
      description: 'Use this API to pause ingestion for a given index.',
      operationId: 'ingestion.pause.0',
    },
  })
  .post('/:alias/ingestion/_resume', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: IngestionModel.ingestionResume0Params,
    query: IngestionModel.ingestionResume0Query,
    body: 'IngestionCommonResumeIngestionRequest',
    response: { 200: 'IngestionCommonResumeIngestionResponse' },
    detail: {
      tags: [],
      summary: 'Resume streaming ingestion for the given index.',
      description: 'Use this API to resume ingestion for the given index.',
      operationId: 'ingestion.resume.0',
    },
  })
  .get('/:alias/ingestion/_state', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: IngestionModel.ingestionGetState0Params,
    query: IngestionModel.ingestionGetState0Query,
    response: { 200: 'IngestionCommonGetIngestionStateResponse' },
    detail: {
      tags: [],
      summary: 'Get the current ingestion state for a given index.',
      description: 'Use this API to retrieve the ingestion state for a given index.',
      operationId: 'ingestion.get_state.0',
    },
  })
