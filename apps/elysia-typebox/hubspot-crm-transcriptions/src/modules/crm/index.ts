import { Elysia, t } from 'elysia'
import {
  CompanyCallerIdSchema,
  CompletedThirdPartyCallRequestSchema,
  CompletedThirdPartyCallResponseSchema,
  ContactCallerIdSchema,
  FormattedPhoneNumberSchema,
  ObjectCoordinatesSchema,
  SpeakerSchema,
  TranscriptCreateRequestSchema,
  TranscriptCreateResponseSchema,
  TranscriptCreateUtteranceSchema,
  TranscriptResponseSchema,
  TranscriptUtteranceSchema,
} from '../../components/schemas'
import { CrmModel } from './model'

export const crm = new Elysia()
  .model({
    CompanyCallerId: CompanyCallerIdSchema,
    CompletedThirdPartyCallRequest: CompletedThirdPartyCallRequestSchema,
    CompletedThirdPartyCallResponse: CompletedThirdPartyCallResponseSchema,
    ContactCallerId: ContactCallerIdSchema,
    FormattedPhoneNumber: FormattedPhoneNumberSchema,
    ObjectCoordinates: ObjectCoordinatesSchema,
    Speaker: SpeakerSchema,
    TranscriptCreateRequest: TranscriptCreateRequestSchema,
    TranscriptCreateResponse: TranscriptCreateResponseSchema,
    TranscriptCreateUtterance: TranscriptCreateUtteranceSchema,
    TranscriptResponse: TranscriptResponseSchema,
    TranscriptUtterance: TranscriptUtteranceSchema,
  })
  .post('/crm/extensions/calling/2026-09/inbound-call', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CompletedThirdPartyCallRequest',
    response: { 200: 'CompletedThirdPartyCallResponse', default: t.Void() },
    detail: {
      tags: ['Advanced'],
      summary: 'Handle Inbound Call',
      description:
        "This endpoint processes inbound calls by accepting a request with details about the call. It requires a JSON payload containing information such as the call's external ID, final status, and phone numbers involved. This operation is useful for integrating third-party call data into HubSpot, allowing for seamless tracking and management of inbound calls.",
      operationId:
        'post-/crm/extensions/calling/2026-09/inbound-call_/crm/v3/extensions/calling/inbound-call',
      security: [
        { oauth2: ['crm.objects.contacts.highly_sensitive.write.v2'] },
        { oauth2: ['crm.objects.contacts.write'] },
        { oauth2: ['crm.objects.contacts.sensitive.write.v2'] },
        { oauth2: ['crm.schemas.contacts.write'] },
      ],
    },
  })
  .post('/crm/extensions/calling/2026-09/transcripts', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TranscriptCreateRequest',
    response: { 200: 'TranscriptCreateResponse', default: t.Void() },
    detail: {
      tags: ['Advanced'],
      summary: 'Create Transcript',
      description:
        'Create a new transcript for a call in your HubSpot account. This endpoint allows you to submit the details of a call transcript, including engagement ID and utterances, to be stored and managed within HubSpot. This is useful for integrating call transcription data into your CRM workflows.',
      operationId:
        'post-/crm/extensions/calling/2026-09/transcripts_/crm/extensions/calling/2026-03/transcripts',
      security: [{ oauth2: ['crm.extensions_calling_transcripts.write'] }],
    },
  })
  .get('/crm/extensions/calling/2026-09/transcripts/:transcriptId', ({ params }) => { throw new Error('Not implemented') }, {
    params:
      CrmModel.getCrmExtensionsCalling202609TranscriptsTranscriptIdCrmExtensionsCalling202603TranscriptsTranscriptIdParams,
    response: { 200: 'TranscriptResponse', default: t.Void() },
    detail: {
      tags: ['Basic'],
      summary: 'Retrieve transcript',
      description:
        'Retrieve a specific call transcript by its unique identifier. This endpoint allows you to access the details of a transcript, including its creation and update timestamps, engagement ID, source, and the transcript utterances. It is useful for reviewing and analyzing call interactions stored in your HubSpot account.',
      operationId:
        'get-/crm/extensions/calling/2026-09/transcripts/{transcriptId}_/crm/extensions/calling/2026-03/transcripts/{transcriptId}',
      security: [{ oauth2: ['crm.extensions_calling_transcripts.read'] }],
    },
  })
  .delete('/crm/extensions/calling/2026-09/transcripts/:transcriptId', ({ params }) => { throw new Error('Not implemented') }, {
    params:
      CrmModel.deleteCrmExtensionsCalling202609TranscriptsTranscriptIdCrmExtensionsCalling202603TranscriptsTranscriptIdParams,
    response: { 204: t.Void(), default: t.Void() },
    detail: {
      tags: ['Basic'],
      summary: 'Delete transcript',
      description:
        'Delete a specific call transcript from your HubSpot account using its unique identifier. This operation is useful for managing and cleaning up transcript data that is no longer needed.',
      operationId:
        'delete-/crm/extensions/calling/2026-09/transcripts/{transcriptId}_/crm/extensions/calling/2026-03/transcripts/{transcriptId}',
      security: [{ oauth2: ['crm.extensions_calling_transcripts.write'] }],
    },
  })
