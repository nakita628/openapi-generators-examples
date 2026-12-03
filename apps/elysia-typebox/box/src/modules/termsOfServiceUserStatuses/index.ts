import { Elysia } from 'elysia'
import {
  ClientErrorSchema,
  TermsOfServiceBaseSchema,
  TermsOfServiceUserStatusSchema,
  TermsOfServiceUserStatusesSchema,
  UserBaseSchema,
  UserMiniSchema,
} from '../../components/schemas'
import { TermsOfServiceUserStatusesModel } from './model'

export const termsOfServiceUserStatuses = new Elysia()
  .model({
    ClientError: ClientErrorSchema,
    TermsOfServiceBase: TermsOfServiceBaseSchema,
    TermsOfServiceUserStatus: TermsOfServiceUserStatusSchema,
    TermsOfServiceUserStatuses: TermsOfServiceUserStatusesSchema,
    UserBase: UserBaseSchema,
    UserMini: UserMiniSchema,
  })
  .get('/terms_of_service_user_statuses', ({ query }) => { throw new Error('Not implemented') }, {
    query: TermsOfServiceUserStatusesModel.get_terms_of_service_user_statusesQuery,
    response: { 200: 'TermsOfServiceUserStatuses', default: 'ClientError' },
    detail: {
      tags: ['Terms of service user statuses'],
      summary: 'List terms of service user statuses',
      description:
        'Retrieves an overview of users and their status for a\nterms of service, including Whether they have accepted\nthe terms and when.',
      operationId: 'get_terms_of_service_user_statuses',
    },
  })
  .post('/terms_of_service_user_statuses', ({ body }) => { throw new Error('Not implemented') }, {
    body: TermsOfServiceUserStatusesModel.post_terms_of_service_user_statusesBody,
    response: { 201: 'TermsOfServiceUserStatus', default: 'ClientError' },
    detail: {
      tags: ['Terms of service user statuses'],
      summary: 'Create terms of service status for new user',
      description: 'Sets the status for a terms of service for a user.',
      operationId: 'post_terms_of_service_user_statuses',
    },
  })
  .put(
    '/terms_of_service_user_statuses/:terms_of_service_user_status_id',
    ({ params, body }) => { throw new Error('Not implemented') },
    {
      params: TermsOfServiceUserStatusesModel.put_terms_of_service_user_statuses_idParams,
      body: TermsOfServiceUserStatusesModel.put_terms_of_service_user_statuses_idBody,
      response: { 200: 'TermsOfServiceUserStatus', default: 'ClientError' },
      detail: {
        tags: ['Terms of service user statuses'],
        summary: 'Update terms of service status for existing user',
        description: 'Updates the status for a terms of service for a user.',
        operationId: 'put_terms_of_service_user_statuses_id',
      },
    },
  )
