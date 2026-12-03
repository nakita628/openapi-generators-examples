import { Elysia } from 'elysia'
import {
  EmptyResponseSchema,
  ErrorSchema,
  ErrorResponseSchema,
  NextPageSchema,
  TagBaseSchema,
  TagCompactSchema,
  TagCreateRequestSchema,
  TagResponseSchema,
  TaskCompactSchema,
  UserCompactSchema,
  WorkspaceCompactSchema,
} from '../../components/schemas'
import { TagsModel } from './model'

export const tags = new Elysia()
  .model({
    EmptyResponse: EmptyResponseSchema,
    Error: ErrorSchema,
    ErrorResponse: ErrorResponseSchema,
    NextPage: NextPageSchema,
    TagBase: TagBaseSchema,
    TagCompact: TagCompactSchema,
    TagCreateRequest: TagCreateRequestSchema,
    TagResponse: TagResponseSchema,
    TaskCompact: TaskCompactSchema,
    UserCompact: UserCompactSchema,
    WorkspaceCompact: WorkspaceCompactSchema,
  })
  .get('/tags', ({ query }) => { throw new Error('Not implemented') }, {
    query: TagsModel.getTagsQuery,
    response: {
      200: TagsModel.getTagsResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Tags'],
      summary: 'Get multiple tags',
      description:
        '<b>Required scope: </b><code>tags:read</code>\n\nReturns the compact tag records for some filtered set of tags. Use one or more of the parameters provided to filter the tags returned.',
      operationId: 'getTags',
      security: [{ personalAccessToken: [] }, { oauth2: ['tags:read'] }],
    },
  })
  .post('/tags', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: TagsModel.createTagQuery,
    body: TagsModel.createTagBody,
    response: {
      201: TagsModel.createTagResponse201,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Tags'],
      summary: 'Create a tag',
      description:
        '<b>Required scope: </b><code>tags:write</code>\n\nCreates a new tag in a workspace or organization.\n\nEvery tag is required to be created in a specific workspace or\norganization, and this cannot be changed once set. Note that you can use\nthe workspace parameter regardless of whether or not it is an\norganization.\n\nReturns the full record of the newly created tag.',
      operationId: 'createTag',
      security: [{ personalAccessToken: [] }, { oauth2: ['tags:write'] }],
    },
  })
  .get('/tags/:tag_gid', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: TagsModel.getTagParams,
    query: TagsModel.getTagQuery,
    response: {
      200: TagsModel.getTagResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Tags'],
      summary: 'Get a tag',
      description:
        '<b>Required scope: </b><code>tags:read</code>\n\nReturns the complete tag record for a single tag.',
      operationId: 'getTag',
      security: [{ personalAccessToken: [] }, { oauth2: ['tags:read'] }],
    },
  })
  .put('/tags/:tag_gid', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: TagsModel.updateTagParams,
    query: TagsModel.updateTagQuery,
    body: TagsModel.updateTagBody,
    response: {
      200: TagsModel.updateTagResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Tags'],
      summary: 'Update a tag',
      description:
        '<b>Required scope: </b><code>tags:write</code>\n\nUpdates the properties of a tag. Only the fields provided in the `data`\nblock will be updated; any unspecified fields will remain unchanged.\n\nWhen using this method, it is best to specify only those fields you wish\nto change, or else you may overwrite changes made by another user since\nyou last retrieved the tag.\n\nReturns the complete updated tag record.',
      operationId: 'updateTag',
      security: [{ personalAccessToken: [] }, { oauth2: ['tags:write'] }],
    },
  })
  .delete('/tags/:tag_gid', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: TagsModel.deleteTagParams,
    query: TagsModel.deleteTagQuery,
    response: {
      200: TagsModel.deleteTagResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Tags'],
      summary: 'Delete a tag',
      description:
        'A specific, existing tag can be deleted by making a DELETE request on\nthe URL for that tag.\n\nReturns an empty data record.',
      operationId: 'deleteTag',
      security: [{ personalAccessToken: [] }, { oauth2: [] }],
    },
  })
  .get('/tags/:tag_gid/tasks', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: TagsModel.getTasksForTagParams,
    query: TagsModel.getTasksForTagQuery,
    response: {
      200: TagsModel.getTasksForTagResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Tasks'],
      summary: 'Get tasks from a tag',
      description:
        '<b>Required scope: </b><code>tasks:read</code>\n\nReturns the compact task records for all tasks with the given tag. Tasks can have more than one tag at a time.',
      operationId: 'getTasksForTag',
      security: [{ personalAccessToken: [] }, { oauth2: ['tasks:read'] }],
    },
  })
