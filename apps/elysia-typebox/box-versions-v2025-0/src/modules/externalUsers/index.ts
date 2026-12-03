import { Elysia } from 'elysia'
import {
  ClientErrorSchema,
  ExternalUserDeletionResultSchema,
  ExternalUsersSubmitDeleteJobRequestSchema,
  ExternalUsersSubmitDeleteJobResponseSchema,
  UserReferenceSchema,
} from '../../components/schemas'
import { ExternalUsersModel } from './model'

export const externalUsers = new Elysia()
  .model({
    ClientError: ClientErrorSchema,
    ExternalUserDeletionResult: ExternalUserDeletionResultSchema,
    ExternalUsersSubmitDeleteJobRequest: ExternalUsersSubmitDeleteJobRequestSchema,
    ExternalUsersSubmitDeleteJobResponse: ExternalUsersSubmitDeleteJobResponseSchema,
    UserReference: UserReferenceSchema,
  })
  .post('/external_users/submit_delete_job', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ExternalUsersModel.postExternalUsersSubmitDeleteJobV20250Headers,
    body: 'ExternalUsersSubmitDeleteJobRequest',
    response: {
      207: 'ExternalUsersSubmitDeleteJobResponse',
      404: 'ClientError',
      default: 'ClientError',
    },
    detail: {
      tags: ['External Users'],
      summary: 'Submit job to delete external users',
      description:
        'Delete external users from current user enterprise. This will remove each\nexternal user from all invited collaborations within the current enterprise.',
      operationId: 'post_external_users_submit_delete_job_v2025.0',
    },
  })
