import { Elysia } from 'elysia'
import {
  ErrorSchema,
  PaginationSchema,
  RevisionSchema,
  SortingSchema,
  UserSchema,
  UserRoleSchema,
} from '../../components/schemas'
import { RevisionsListModel } from './model'

export const revisionsList = new Elysia()
  .model({
    Error: ErrorSchema,
    Pagination: PaginationSchema,
    Revision: RevisionSchema,
    Sorting: SortingSchema,
    User: UserSchema,
    UserRole: UserRoleSchema,
  })
  .post('/revisions.list', ({ body }) => { throw new Error('Not implemented') }, {
    body: RevisionsListModel.revisionsListBody,
    response: {
      200: RevisionsListModel.revisionsListResponse200,
      401: 'Error',
      403: 'Error',
      429: RevisionsListModel.revisionsListResponse429,
    },
    detail: {
      tags: ['Revisions'],
      summary: 'List all revisions',
      description:
        "List all revisions for a specific document. Revisions represent historical snapshots of a document's content and can be used to track changes over time. The `data` and `text` fields are omitted from listed revisions for performance; use `revisions.info` to retrieve the full content of a specific revision.",
      operationId: 'revisionsList',
    },
  })
