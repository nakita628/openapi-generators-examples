import { Elysia } from 'elysia'
import {
  ArnSchema,
  ConferencePreferenceSchema,
  NotFoundExceptionSchema,
  PutConferencePreferenceRequestSchema,
  PutConferencePreferenceResponseSchema,
} from '../../components/schemas'
import { XAmzTargetAlexaforbusinessPutconferencepreferenceModel } from './model'

export const xAmzTargetAlexaforbusinessPutconferencepreference = new Elysia()
  .model({
    Arn: ArnSchema,
    ConferencePreference: ConferencePreferenceSchema,
    NotFoundException: NotFoundExceptionSchema,
    PutConferencePreferenceRequest: PutConferencePreferenceRequestSchema,
    PutConferencePreferenceResponse: PutConferencePreferenceResponseSchema,
  })
  .post('/#X-Amz-Target=AlexaForBusiness.PutConferencePreference', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAlexaforbusinessPutconferencepreferenceModel.PutConferencePreferenceHeaders,
    body: 'PutConferencePreferenceRequest',
    response: { 200: 'PutConferencePreferenceResponse', 480: 'NotFoundException' },
    detail: {
      tags: [],
      description:
        'Sets the conference preferences on a specific conference provider at the account level.',
      operationId: 'PutConferencePreference',
    },
  })
