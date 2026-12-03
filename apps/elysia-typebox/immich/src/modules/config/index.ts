import { Elysia } from 'elysia'
import {
  HlsVideoResolutionSchema,
  UserConfigClipDtoSchema,
  UserConfigDtoSchema,
  UserConfigDuplicateDetectionDtoSchema,
  UserConfigFFmpegDtoSchema,
  UserConfigFFmpegRealtimeDtoSchema,
  UserConfigFacialRecognitionDtoSchema,
  UserConfigGeneratedFullsizeImageDtoSchema,
  UserConfigGeneratedImageDtoSchema,
  UserConfigImageDtoSchema,
  UserConfigMachineLearningDtoSchema,
  UserConfigMapDtoSchema,
  UserConfigNotificationsDtoSchema,
  UserConfigOAuthDtoSchema,
  UserConfigOcrDtoSchema,
  UserConfigPasskeyDtoSchema,
  UserConfigPasswordLoginDtoSchema,
  UserConfigReverseGeocodingDtoSchema,
  UserConfigServerDtoSchema,
  UserConfigSmtpDtoSchema,
  UserConfigTrashDtoSchema,
  UserConfigUserDtoSchema,
  VideoCodecSchema,
} from '../../components/schemas'
import { ConfigModel } from './model'

export const config = new Elysia()
  .model({
    HlsVideoResolution: HlsVideoResolutionSchema,
    UserConfigClipDto: UserConfigClipDtoSchema,
    UserConfigDto: UserConfigDtoSchema,
    UserConfigDuplicateDetectionDto: UserConfigDuplicateDetectionDtoSchema,
    UserConfigFFmpegDto: UserConfigFFmpegDtoSchema,
    UserConfigFFmpegRealtimeDto: UserConfigFFmpegRealtimeDtoSchema,
    UserConfigFacialRecognitionDto: UserConfigFacialRecognitionDtoSchema,
    UserConfigGeneratedFullsizeImageDto: UserConfigGeneratedFullsizeImageDtoSchema,
    UserConfigGeneratedImageDto: UserConfigGeneratedImageDtoSchema,
    UserConfigImageDto: UserConfigImageDtoSchema,
    UserConfigMachineLearningDto: UserConfigMachineLearningDtoSchema,
    UserConfigMapDto: UserConfigMapDtoSchema,
    UserConfigNotificationsDto: UserConfigNotificationsDtoSchema,
    UserConfigOAuthDto: UserConfigOAuthDtoSchema,
    UserConfigOcrDto: UserConfigOcrDtoSchema,
    UserConfigPasskeyDto: UserConfigPasskeyDtoSchema,
    UserConfigPasswordLoginDto: UserConfigPasswordLoginDtoSchema,
    UserConfigReverseGeocodingDto: UserConfigReverseGeocodingDtoSchema,
    UserConfigServerDto: UserConfigServerDtoSchema,
    UserConfigSmtpDto: UserConfigSmtpDtoSchema,
    UserConfigTrashDto: UserConfigTrashDtoSchema,
    UserConfigUserDto: UserConfigUserDtoSchema,
    VideoCodec: VideoCodecSchema,
  })
  .get('/config', () => { throw new Error('Not implemented') }, {
    response: { 200: 'UserConfigDto' },
    detail: {
      tags: ['Config (user)'],
      summary: 'Get the configuration with user visibility',
      description:
        'Retrieve the system configuration properties that are visible to logged in users.',
      operationId: 'getUserConfig',
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
    },
  })
  .get('/config/defaults', () => { throw new Error('Not implemented') }, {
    response: { 200: 'UserConfigDto' },
    detail: {
      tags: ['Config (user)'],
      summary: 'Get the default configuration with user visibility',
      description:
        'Retrieve the default value of the configuration properties that are visible to logged in users.',
      operationId: 'getUserConfigDefaults',
      security: [{ bearer: [] }, { cookie: [] }, { api_key: [] }],
    },
  })
