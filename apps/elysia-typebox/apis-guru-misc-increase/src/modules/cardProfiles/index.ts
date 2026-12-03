import { Elysia } from 'elysia'
import {
  CardProfileSchema,
  CardProfileListSchema,
  CreateACardProfileParametersSchema,
  ErrorSchema,
} from '../../components/schemas'
import { CardProfilesModel } from './model'

export const cardProfiles = new Elysia()
  .model({
    CardProfile: CardProfileSchema,
    CardProfileList: CardProfileListSchema,
    CreateACardProfileParameters: CreateACardProfileParametersSchema,
    Error: ErrorSchema,
  })
  .get('/card_profiles', ({ query }) => { throw new Error('Not implemented') }, {
    query: CardProfilesModel.list_card_profilesQuery,
    response: { 200: 'CardProfileList', default: 'Error' },
    detail: { tags: [], summary: 'List Card Profiles', operationId: 'list_card_profiles' },
  })
  .post('/card_profiles', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateACardProfileParameters',
    response: { 200: 'CardProfile', default: 'Error' },
    detail: { tags: [], summary: 'Create a Card Profile', operationId: 'create_a_card_profile' },
  })
  .get('/card_profiles/:card_profile_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: CardProfilesModel.retrieve_a_card_profileParams,
    response: { 200: 'CardProfile', default: 'Error' },
    detail: {
      tags: [],
      summary: 'Retrieve a Card Profile',
      operationId: 'retrieve_a_card_profile',
    },
  })
