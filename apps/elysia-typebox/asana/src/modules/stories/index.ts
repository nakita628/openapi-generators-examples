import { Elysia } from 'elysia'
import {
  CustomFieldCompactSchema,
  EmptyResponseSchema,
  EnumOptionSchema,
  ErrorSchema,
  ErrorResponseSchema,
  LikeSchema,
  PreviewSchema,
  ProjectCompactSchema,
  ReactionSummaryItemCompactSchema,
  SectionCompactSchema,
  StoryBaseSchema,
  StoryCompactSchema,
  StoryResponseSchema,
  StoryResponseDatesSchema,
  TagCompactSchema,
  TaskCompactSchema,
  UserCompactSchema,
} from '../../components/schemas'
import { StoriesModel } from './model'

export const stories = new Elysia()
  .model({
    CustomFieldCompact: CustomFieldCompactSchema,
    EmptyResponse: EmptyResponseSchema,
    EnumOption: EnumOptionSchema,
    Error: ErrorSchema,
    ErrorResponse: ErrorResponseSchema,
    Like: LikeSchema,
    Preview: PreviewSchema,
    ProjectCompact: ProjectCompactSchema,
    ReactionSummaryItemCompact: ReactionSummaryItemCompactSchema,
    SectionCompact: SectionCompactSchema,
    StoryBase: StoryBaseSchema,
    StoryCompact: StoryCompactSchema,
    StoryResponse: StoryResponseSchema,
    StoryResponseDates: StoryResponseDatesSchema,
    TagCompact: TagCompactSchema,
    TaskCompact: TaskCompactSchema,
    UserCompact: UserCompactSchema,
  })
  .get('/stories/:story_gid', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: StoriesModel.getStoryParams,
    query: StoriesModel.getStoryQuery,
    response: {
      200: StoriesModel.getStoryResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Stories'],
      summary: 'Get a story',
      description:
        '<b>Required scope: </b><code>stories:read</code>\n\n<table>\n  <tr>\n    <th>Field</th>\n    <th>Required Scope</th>\n  </tr>\n  <tr>\n    <td><code>previews</code></td>\n    <td><code>attachments:read</code></td>\n  </tr>\n  <tr>\n    <td><code>attachments</code></td>\n    <td><code>attachments:read</code></td>\n  </tr>\n</table>\n\nReturns the full record for a single story.',
      operationId: 'getStory',
      security: [{ personalAccessToken: [] }, { oauth2: ['stories:read'] }],
    },
  })
  .put('/stories/:story_gid', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: StoriesModel.updateStoryParams,
    query: StoriesModel.updateStoryQuery,
    body: StoriesModel.updateStoryBody,
    response: {
      200: StoriesModel.updateStoryResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Stories'],
      summary: 'Update a story',
      description:
        '<b>Required scope: </b><code>stories:write</code>\n\nUpdates the story and returns the full record for the updated story. Only comment stories can have their text updated, and only comment stories and attachment stories can be pinned. Only one of `text` and `html_text` can be specified.',
      operationId: 'updateStory',
      security: [{ personalAccessToken: [] }, { oauth2: ['stories:write'] }],
    },
  })
  .delete('/stories/:story_gid', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: StoriesModel.deleteStoryParams,
    query: StoriesModel.deleteStoryQuery,
    response: {
      200: StoriesModel.deleteStoryResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Stories'],
      summary: 'Delete a story',
      description:
        '<b>Required scope: </b><code>stories:delete</code>\n\nDeletes a story. A user can only delete stories they have created.\n\nReturns an empty data record.',
      operationId: 'deleteStory',
      security: [{ personalAccessToken: [] }, { oauth2: ['stories:delete'] }],
    },
  })
