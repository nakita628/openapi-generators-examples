import { Elysia } from 'elysia'
import {
  FineTuningResponseModelSchema,
  GetVoicesV2ResponseModelSchema,
  HTTPValidationErrorSchema,
  ManualVerificationFileResponseModelSchema,
  ManualVerificationResponseModelSchema,
  ReaderResourceResponseModelSchema,
  RecordingResponseModelSchema,
  SampleResponseModelSchema,
  SpeakerResponseModelSchema,
  SpeakerSeparationResponseModelSchema,
  UtteranceResponseModelSchema,
  ValidationErrorSchema,
  VerificationAttemptResponseModelSchema,
  VerifiedVoiceLanguageResponseModelSchema,
  VoiceResponseModelSchema,
  VoiceSettingsResponseModelSchema,
  VoiceSharingModerationCheckResponseModelSchema,
  VoiceSharingResponseModelSchema,
  VoiceVerificationResponseModelSchema,
} from '../../components/schemas'
import { V2Model } from './model'

export const v2 = new Elysia()
  .model({
    FineTuningResponseModel: FineTuningResponseModelSchema,
    GetVoicesV2ResponseModel: GetVoicesV2ResponseModelSchema,
    HTTPValidationError: HTTPValidationErrorSchema,
    ManualVerificationFileResponseModel: ManualVerificationFileResponseModelSchema,
    ManualVerificationResponseModel: ManualVerificationResponseModelSchema,
    ReaderResourceResponseModel: ReaderResourceResponseModelSchema,
    RecordingResponseModel: RecordingResponseModelSchema,
    SampleResponseModel: SampleResponseModelSchema,
    SpeakerResponseModel: SpeakerResponseModelSchema,
    SpeakerSeparationResponseModel: SpeakerSeparationResponseModelSchema,
    UtteranceResponseModel: UtteranceResponseModelSchema,
    ValidationError: ValidationErrorSchema,
    VerificationAttemptResponseModel: VerificationAttemptResponseModelSchema,
    VerifiedVoiceLanguageResponseModel: VerifiedVoiceLanguageResponseModelSchema,
    VoiceResponseModel: VoiceResponseModelSchema,
    VoiceSettingsResponseModel: VoiceSettingsResponseModelSchema,
    VoiceSharingModerationCheckResponseModel: VoiceSharingModerationCheckResponseModelSchema,
    VoiceSharingResponseModel: VoiceSharingResponseModelSchema,
    VoiceVerificationResponseModel: VoiceVerificationResponseModelSchema,
  })
  .get('/v2/voices', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V2Model.get_user_voices_v2Query,
    headers: V2Model.get_user_voices_v2Headers,
    response: { 200: 'GetVoicesV2ResponseModel', 422: 'HTTPValidationError' },
    detail: {
      tags: ['voices', 'voices'],
      summary: 'Get Voices V2',
      description:
        'Gets a list of all available voices for a user with search, filtering and pagination.',
      operationId: 'get_user_voices_v2',
    },
  })
