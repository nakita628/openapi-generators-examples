import { Elysia } from 'elysia'
import {
  ErrorSchema,
  RevisionSchema,
  RevisionDetailSchema,
  UserSchema,
  UserRoleSchema,
} from '../../components/schemas'
import { RevisionsInfoModel } from './model'

export const revisionsInfo = new Elysia()
  .model({
    Error: ErrorSchema,
    Revision: RevisionSchema,
    RevisionDetail: RevisionDetailSchema,
    User: UserSchema,
    UserRole: UserRoleSchema,
  })
  .post('/revisions.info', ({ body }) => { throw new Error('Not implemented') }, {
    body: RevisionsInfoModel.revisionsInfoBody,
    response: {
      200: RevisionsInfoModel.revisionsInfoResponse200,
      401: 'Error',
      403: 'Error',
      404: 'Error',
      429: RevisionsInfoModel.revisionsInfoResponse429,
    },
    detail: {
      tags: ['Revisions'],
      summary: 'Retrieve a revision',
      description:
        'A revision is a snapshot of a document at a specific point in time. This endpoint allows you to retrieve a specific version of a document by its unique identifier.',
      operationId: 'revisionsInfo',
    },
  })
