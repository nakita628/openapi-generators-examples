import { Elysia } from 'elysia'
import {
  ArnSchema,
  ConferencePreferenceSchema,
  GetConferencePreferenceRequestSchema,
  GetConferencePreferenceResponseSchema,
  NotFoundExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAlexaforbusinessGetconferencepreferenceModel } from './model'

export const xAmzTargetAlexaforbusinessGetconferencepreference = new Elysia()
  .model({
    Arn: ArnSchema,
    ConferencePreference: ConferencePreferenceSchema,
    GetConferencePreferenceRequest: GetConferencePreferenceRequestSchema,
    GetConferencePreferenceResponse: GetConferencePreferenceResponseSchema,
    NotFoundException: NotFoundExceptionSchema,
  })
  .post('/#X-Amz-Target=AlexaForBusiness.GetConferencePreference', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAlexaforbusinessGetconferencepreferenceModel.GetConferencePreferenceHeaders,
    body: 'GetConferencePreferenceRequest',
    response: { 200: 'GetConferencePreferenceResponse', 480: 'NotFoundException' },
    detail: {
      tags: [],
      description: 'Retrieves the existing conference preferences.',
      operationId: 'GetConferencePreference',
    },
  })
