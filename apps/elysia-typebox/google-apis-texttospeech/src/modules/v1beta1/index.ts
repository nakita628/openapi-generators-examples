import { Elysia } from 'elysia'
import {
  AudioConfigSchema,
  CustomVoiceParamsSchema,
  ListOperationsResponseSchema,
  ListVoicesResponseSchema,
  OperationSchema,
  StatusSchema,
  SynthesisInputSchema,
  SynthesizeSpeechRequestSchema,
  SynthesizeSpeechResponseSchema,
  TimepointSchema,
  VoiceSchema,
  VoiceSelectionParamsSchema,
} from '../../components/schemas'
import { V1beta1Model } from './model'

export const v1beta1 = new Elysia()
  .model({
    AudioConfig: AudioConfigSchema,
    CustomVoiceParams: CustomVoiceParamsSchema,
    ListOperationsResponse: ListOperationsResponseSchema,
    ListVoicesResponse: ListVoicesResponseSchema,
    Operation: OperationSchema,
    Status: StatusSchema,
    SynthesisInput: SynthesisInputSchema,
    SynthesizeSpeechRequest: SynthesizeSpeechRequestSchema,
    SynthesizeSpeechResponse: SynthesizeSpeechResponseSchema,
    Timepoint: TimepointSchema,
    Voice: VoiceSchema,
    VoiceSelectionParams: VoiceSelectionParamsSchema,
  })
  .post('/v1beta1/text:synthesize', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1beta1Model.texttospeechTextSynthesizeQuery,
    body: 'SynthesizeSpeechRequest',
    response: { 200: 'SynthesizeSpeechResponse' },
    detail: {
      tags: ['text'],
      description:
        'Synthesizes speech synchronously: receive results after all text input has been processed.',
      operationId: 'texttospeech.text.synthesize',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1beta1/voices', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1beta1Model.texttospeechVoicesListQuery,
    response: { 200: 'ListVoicesResponse' },
    detail: {
      tags: ['voices'],
      description: 'Returns a list of Voice supported for synthesis.',
      operationId: 'texttospeech.voices.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1beta1/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.texttospeechProjectsLocationsOperationsGetParams,
    query: V1beta1Model.texttospeechProjectsLocationsOperationsGetQuery,
    response: { 200: 'Operation' },
    detail: {
      tags: ['projects'],
      description:
        'Gets the latest state of a long-running operation. Clients can use this method to poll the operation result at intervals as recommended by the API service.',
      operationId: 'texttospeech.projects.locations.operations.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1beta1/:name/operations', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.texttospeechProjectsLocationsOperationsListParams,
    query: V1beta1Model.texttospeechProjectsLocationsOperationsListQuery,
    response: { 200: 'ListOperationsResponse' },
    detail: {
      tags: ['projects'],
      description:
        "Lists operations that match the specified filter in the request. If the server doesn't support this method, it returns `UNIMPLEMENTED`.",
      operationId: 'texttospeech.projects.locations.operations.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
