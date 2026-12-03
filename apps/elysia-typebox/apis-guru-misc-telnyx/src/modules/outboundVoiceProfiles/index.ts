import { Elysia, t } from 'elysia'
import {
  CreateOutboundVoiceProfileRequestSchema,
  OutboundCallRecordingSchema,
  OutboundVoiceProfileSchema,
  PaginationMetaSchema,
  ServicePlanSchema,
  TrafficTypeSchema,
  UpdateOutboundVoiceProfileRequestSchema,
  UsagePaymentMethodSchema,
} from '../../components/schemas'
import { OutboundVoiceProfilesModel } from './model'

export const outboundVoiceProfiles = new Elysia()
  .model({
    CreateOutboundVoiceProfileRequest: CreateOutboundVoiceProfileRequestSchema,
    OutboundCallRecording: OutboundCallRecordingSchema,
    OutboundVoiceProfile: OutboundVoiceProfileSchema,
    PaginationMeta: PaginationMetaSchema,
    ServicePlan: ServicePlanSchema,
    TrafficType: TrafficTypeSchema,
    UpdateOutboundVoiceProfileRequest: UpdateOutboundVoiceProfileRequestSchema,
    UsagePaymentMethod: UsagePaymentMethodSchema,
  })
  .get('/outbound_voice_profiles', ({ query }) => { throw new Error('Not implemented') }, {
    query: OutboundVoiceProfilesModel.listOutboundVoiceProfilesQuery,
    response: {
      200: OutboundVoiceProfilesModel.listOutboundVoiceProfilesResponse200,
      401: t.Void(),
      422: t.Void(),
    },
    detail: {
      tags: ['Outbound Voice Profiles'],
      summary: 'Get all outbound voice profiles',
      description:
        'Get all outbound voice profiles belonging to the user that match the given filters.',
      operationId: 'listOutboundVoiceProfiles',
    },
  })
  .post('/outbound_voice_profiles', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateOutboundVoiceProfileRequest',
    response: {
      200: OutboundVoiceProfilesModel.createOutboundVoiceProfileResponse200,
      401: t.Void(),
      404: t.Void(),
      422: t.Void(),
    },
    detail: {
      tags: ['Outbound Voice Profiles'],
      summary: 'Create an outbound voice profile',
      description: 'Create an outbound voice profile.',
      operationId: 'createOutboundVoiceProfile',
    },
  })
  .get('/outbound_voice_profiles/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: OutboundVoiceProfilesModel.retrieveOutboundVoiceProfileParams,
    response: {
      200: OutboundVoiceProfilesModel.retrieveOutboundVoiceProfileResponse200,
      401: t.Void(),
      404: t.Void(),
      422: t.Void(),
    },
    detail: {
      tags: ['Outbound Voice Profiles'],
      summary: 'Retrieve an outbound voice profile',
      description: 'Retrieves the details of an existing outbound voice profile.',
      operationId: 'retrieveOutboundVoiceProfile',
    },
  })
  .delete('/outbound_voice_profiles/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: OutboundVoiceProfilesModel.deleteOutboundVoiceProfileParams,
    response: {
      200: OutboundVoiceProfilesModel.deleteOutboundVoiceProfileResponse200,
      401: t.Void(),
      404: t.Void(),
      422: t.Void(),
    },
    detail: {
      tags: ['Outbound Voice Profiles'],
      summary: 'Delete an outbound voice profile',
      description: 'Deletes an existing outbound voice profile.',
      operationId: 'deleteOutboundVoiceProfile',
    },
  })
  .patch('/outbound_voice_profiles/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OutboundVoiceProfilesModel.updateOutboundVoiceProfileParams,
    body: 'UpdateOutboundVoiceProfileRequest',
    response: {
      200: OutboundVoiceProfilesModel.updateOutboundVoiceProfileResponse200,
      401: t.Void(),
      404: t.Void(),
      422: t.Void(),
    },
    detail: {
      tags: ['Outbound Voice Profiles'],
      summary: 'Updates an existing outbound voice profile.',
      description: 'Updates an existing outbound voice profile.',
      operationId: 'updateOutboundVoiceProfile',
    },
  })
