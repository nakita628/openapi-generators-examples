import { Elysia } from 'elysia'
import { ErrorSchema, RevisionSchema, UserSchema, UserRoleSchema } from '../../components/schemas'
import { RevisionsUpdateModel } from './model'

export const revisionsUpdate = new Elysia()
  .model({
    Error: ErrorSchema,
    Revision: RevisionSchema,
    User: UserSchema,
    UserRole: UserRoleSchema,
  })
  .post('/revisions.update', ({ body }) => { throw new Error('Not implemented') }, {
    body: RevisionsUpdateModel.revisionsUpdateBody,
    response: {
      200: RevisionsUpdateModel.revisionsUpdateResponse200,
      400: 'Error',
      401: 'Error',
      403: 'Error',
      404: 'Error',
      429: RevisionsUpdateModel.revisionsUpdateResponse429,
    },
    detail: {
      tags: ['Revisions'],
      summary: 'Update a revision',
      description:
        'Update the details of a revision. Currently only the name of the revision can be changed, which is used to label significant versions of a document.',
      operationId: 'revisionsUpdate',
    },
  })
