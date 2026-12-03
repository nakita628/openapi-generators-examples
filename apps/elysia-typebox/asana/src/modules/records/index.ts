import { Elysia } from 'elysia'
import {
  AsanaNamedResourceSchema,
  CustomFieldBaseSchema,
  CustomFieldCompactSchema,
  CustomFieldResponseSchema,
  EmptyResponseSchema,
  EnumOptionSchema,
  ErrorSchema,
  ErrorResponseSchema,
  LikeSchema,
  NextPageSchema,
  PreviewSchema,
  ProjectCompactSchema,
  ReactionSummaryItemCompactSchema,
  RecordItemCompactSchema,
  RecordItemRequestSchema,
  RecordItemResponseSchema,
  RecordItemUpdateRequestSchema,
  SectionCompactSchema,
  StoryBaseSchema,
  StoryCompactSchema,
  StoryResponseSchema,
  StoryResponseDatesSchema,
  TableCompactSchema,
  TagCompactSchema,
  TaskCompactSchema,
  UserCompactSchema,
  WorkspaceCompactSchema,
} from '../../components/schemas'
import { RecordsModel } from './model'

export const records = new Elysia()
  .model({
    AsanaNamedResource: AsanaNamedResourceSchema,
    CustomFieldBase: CustomFieldBaseSchema,
    CustomFieldCompact: CustomFieldCompactSchema,
    CustomFieldResponse: CustomFieldResponseSchema,
    EmptyResponse: EmptyResponseSchema,
    EnumOption: EnumOptionSchema,
    Error: ErrorSchema,
    ErrorResponse: ErrorResponseSchema,
    Like: LikeSchema,
    NextPage: NextPageSchema,
    Preview: PreviewSchema,
    ProjectCompact: ProjectCompactSchema,
    ReactionSummaryItemCompact: ReactionSummaryItemCompactSchema,
    RecordItemCompact: RecordItemCompactSchema,
    RecordItemRequest: RecordItemRequestSchema,
    RecordItemResponse: RecordItemResponseSchema,
    RecordItemUpdateRequest: RecordItemUpdateRequestSchema,
    SectionCompact: SectionCompactSchema,
    StoryBase: StoryBaseSchema,
    StoryCompact: StoryCompactSchema,
    StoryResponse: StoryResponseSchema,
    StoryResponseDates: StoryResponseDatesSchema,
    TableCompact: TableCompactSchema,
    TagCompact: TagCompactSchema,
    TaskCompact: TaskCompactSchema,
    UserCompact: UserCompactSchema,
    WorkspaceCompact: WorkspaceCompactSchema,
  })
  .post('/records', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: RecordsModel.createRecordQuery,
    body: RecordsModel.createRecordBody,
    response: {
      201: RecordsModel.createRecordResponse201,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      402: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      409: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Records'],
      summary: 'Create a record',
      description:
        '<b>Required scope: </b><code>records:write</code>\n\nCreates a new record in a table.\n\nReturns the full record of the newly created record.',
      operationId: 'createRecord',
      security: [{ personalAccessToken: [] }, { oauth2: ['records:write'] }],
    },
  })
  .get('/records/:record_gid', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: RecordsModel.getRecordParams,
    query: RecordsModel.getRecordQuery,
    response: {
      200: RecordsModel.getRecordResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      402: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Records'],
      summary: 'Get a record',
      description:
        '<b>Required scope: </b><code>records:read</code>\n\nReturns the complete record for a single record.',
      operationId: 'getRecord',
      security: [{ personalAccessToken: [] }, { oauth2: ['records:read'] }],
    },
  })
  .put('/records/:record_gid', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: RecordsModel.updateRecordParams,
    query: RecordsModel.updateRecordQuery,
    body: RecordsModel.updateRecordBody,
    response: {
      200: RecordsModel.updateRecordResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      402: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Records'],
      summary: 'Update a record',
      description:
        '<b>Required scope: </b><code>records:write</code>\n\nA specific, existing record can be updated by making a PUT request on\nthe URL for that record. Only the fields provided in the `data` block\nwill be updated; any unspecified fields will remain unchanged.\n\nReturns the complete updated record.',
      operationId: 'updateRecord',
      security: [{ personalAccessToken: [] }, { oauth2: ['records:write'] }],
    },
  })
  .delete('/records/:record_gid', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: RecordsModel.deleteRecordParams,
    query: RecordsModel.deleteRecordQuery,
    response: {
      200: RecordsModel.deleteRecordResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      402: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Records'],
      summary: 'Delete a record',
      description:
        '<b>Required scope: </b><code>records:delete</code>\n\nA specific, existing record can be deleted by making a DELETE request\non the URL for that record.\n\nReturns an empty data record.',
      operationId: 'deleteRecord',
      security: [{ personalAccessToken: [] }, { oauth2: ['records:delete'] }],
    },
  })
  .get('/records/:record_gid/stories', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: RecordsModel.getStoriesForRecordParams,
    query: RecordsModel.getStoriesForRecordQuery,
    response: {
      200: RecordsModel.getStoriesForRecordResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Stories'],
      summary: 'Get stories from a record',
      description:
        '<b>Required scope: </b><code>stories:read</code>\n\nReturns the compact records for all stories on the record.',
      operationId: 'getStoriesForRecord',
      security: [{ personalAccessToken: [] }, { oauth2: ['stories:read'] }],
    },
  })
  .post('/records/:record_gid/stories', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: RecordsModel.createStoryForRecordParams,
    query: RecordsModel.createStoryForRecordQuery,
    body: RecordsModel.createStoryForRecordBody,
    response: {
      201: RecordsModel.createStoryForRecordResponse201,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Stories'],
      summary: 'Create a story on a record',
      description:
        '<b>Required scope: </b><code>stories:write</code>\n\nAdds a story to a record. This endpoint currently only allows for\ncomment stories to be created. The comment will be authored by the\ncurrently authenticated user, and timestamped when the server receives\nthe request.\n\nReturns the full record for the new story added to the record.',
      operationId: 'createStoryForRecord',
      security: [{ personalAccessToken: [] }, { oauth2: ['stories:write'] }],
    },
  })
