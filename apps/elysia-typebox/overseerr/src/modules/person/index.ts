import { Elysia } from 'elysia'
import {
  CreditCastSchema,
  CreditCrewSchema,
  MediaInfoSchema,
  MediaRequestSchema,
  PersonDetailsSchema,
  UserSchema,
} from '../../components/schemas'
import { PersonModel } from './model'

export const person = new Elysia()
  .model({
    CreditCast: CreditCastSchema,
    CreditCrew: CreditCrewSchema,
    MediaInfo: MediaInfoSchema,
    MediaRequest: MediaRequestSchema,
    PersonDetails: PersonDetailsSchema,
    User: UserSchema,
  })
  .get('/person/:personId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: PersonModel.getPersonByPersonIdParams,
    query: PersonModel.getPersonByPersonIdQuery,
    response: { 200: 'PersonDetails' },
    detail: {
      tags: ['person'],
      summary: 'Get person details',
      description: 'Returns person details based on provided personId in a JSON object.',
      operationId: 'getPersonByPersonId',
    },
  })
  .get('/person/:personId/combined_credits', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: PersonModel.getPersonByPersonIdCombined_creditsParams,
    query: PersonModel.getPersonByPersonIdCombined_creditsQuery,
    response: { 200: PersonModel.getPersonByPersonIdCombined_creditsResponse200 },
    detail: {
      tags: ['person'],
      summary: 'Get combined credits',
      description:
        "Returns the person's combined credits based on the provided personId in a JSON object.",
      operationId: 'getPersonByPersonIdCombined_credits',
    },
  })
