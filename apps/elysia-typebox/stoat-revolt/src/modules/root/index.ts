import { Elysia } from 'elysia'
import {
  CaptchaFeatureSchema,
  ErrorSchema,
  FeatureSchema,
  GlobalLimitsSchema,
  LegalLinksSchema,
  LimitsConfigSchema,
  RevoltConfigSchema,
  RevoltFeaturesSchema,
  UserLimitsSchema,
  VoiceFeatureSchema,
  VoiceNodeSchema,
} from '../../components/schemas'
import { RootModel } from './model'

export const root = new Elysia()
  .model({
    CaptchaFeature: CaptchaFeatureSchema,
    Error: ErrorSchema,
    Feature: FeatureSchema,
    GlobalLimits: GlobalLimitsSchema,
    LegalLinks: LegalLinksSchema,
    LimitsConfig: LimitsConfigSchema,
    RevoltConfig: RevoltConfigSchema,
    RevoltFeatures: RevoltFeaturesSchema,
    UserLimits: UserLimitsSchema,
    VoiceFeature: VoiceFeatureSchema,
    VoiceNode: VoiceNodeSchema,
  })
  .get('/', () => { throw new Error('Not implemented') }, {
    response: { 200: 'RevoltConfig', default: 'Error' },
    detail: {
      tags: ['Core'],
      summary: 'Query Node',
      description: 'Fetch the server configuration for this Revolt instance.',
      operationId: 'root_root',
    },
  })
