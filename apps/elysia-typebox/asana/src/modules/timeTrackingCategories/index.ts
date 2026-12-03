import { Elysia } from 'elysia'
import {
  EmptyResponseSchema,
  ErrorSchema,
  ErrorResponseSchema,
  NextPageSchema,
  ProjectCompactSchema,
  TimeTrackingCategoryBaseRequestSchema,
  TimeTrackingCategoryCompactSchema,
  TimeTrackingCategoryCreateRequestSchema,
  TimeTrackingCategoryResponseSchema,
  TimeTrackingCategoryUpdateRequestSchema,
  TimeTrackingEntryCompactSchema,
  UserCompactSchema,
} from '../../components/schemas'
import { TimeTrackingCategoriesModel } from './model'

export const timeTrackingCategories = new Elysia()
  .model({
    EmptyResponse: EmptyResponseSchema,
    Error: ErrorSchema,
    ErrorResponse: ErrorResponseSchema,
    NextPage: NextPageSchema,
    ProjectCompact: ProjectCompactSchema,
    TimeTrackingCategoryBaseRequest: TimeTrackingCategoryBaseRequestSchema,
    TimeTrackingCategoryCompact: TimeTrackingCategoryCompactSchema,
    TimeTrackingCategoryCreateRequest: TimeTrackingCategoryCreateRequestSchema,
    TimeTrackingCategoryResponse: TimeTrackingCategoryResponseSchema,
    TimeTrackingCategoryUpdateRequest: TimeTrackingCategoryUpdateRequestSchema,
    TimeTrackingEntryCompact: TimeTrackingEntryCompactSchema,
    UserCompact: UserCompactSchema,
  })
  .get('/time_tracking_categories/:time_tracking_category_gid', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: TimeTrackingCategoriesModel.getTimeTrackingCategoryParams,
    query: TimeTrackingCategoriesModel.getTimeTrackingCategoryQuery,
    response: {
      200: TimeTrackingCategoriesModel.getTimeTrackingCategoryResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Time tracking categories'],
      summary: 'Get a time tracking category',
      description:
        '<b>Required scope: </b><code>time_tracking_categories:read</code>\n\nReturns the complete time tracking category record for a single time tracking category.',
      operationId: 'getTimeTrackingCategory',
      security: [{ personalAccessToken: [] }, { oauth2: ['time_tracking_categories:read'] }],
    },
  })
  .put('/time_tracking_categories/:time_tracking_category_gid', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: TimeTrackingCategoriesModel.updateTimeTrackingCategoryParams,
    query: TimeTrackingCategoriesModel.updateTimeTrackingCategoryQuery,
    body: TimeTrackingCategoriesModel.updateTimeTrackingCategoryBody,
    response: {
      200: TimeTrackingCategoriesModel.updateTimeTrackingCategoryResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Time tracking categories'],
      summary: 'Update a time tracking category',
      description:
        '<b>Required scope: </b><code>time_tracking_categories:write</code>\n\nUpdates the properties of a time tracking category. Only the fields provided in the\n`data` block will be updated; any unspecified fields will remain unchanged.\n\nReturns the complete updated time tracking category record.',
      operationId: 'updateTimeTrackingCategory',
      security: [{ personalAccessToken: [] }, { oauth2: ['time_tracking_categories:write'] }],
    },
  })
  .delete('/time_tracking_categories/:time_tracking_category_gid', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: TimeTrackingCategoriesModel.deleteTimeTrackingCategoryParams,
    query: TimeTrackingCategoriesModel.deleteTimeTrackingCategoryQuery,
    response: {
      200: TimeTrackingCategoriesModel.deleteTimeTrackingCategoryResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Time tracking categories'],
      summary: 'Delete a time tracking category',
      description:
        '<b>Required scope: </b><code>time_tracking_categories:delete</code>\n\nDeletes a specific, existing time tracking category.\n\nReturns an empty data record.',
      operationId: 'deleteTimeTrackingCategory',
      security: [{ personalAccessToken: [] }, { oauth2: ['time_tracking_categories:delete'] }],
    },
  })
  .get(
    '/time_tracking_categories/:time_tracking_category_gid/time_tracking_entries',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: TimeTrackingCategoriesModel.getTimeTrackingEntriesForTimeTrackingCategoryParams,
      query: TimeTrackingCategoriesModel.getTimeTrackingEntriesForTimeTrackingCategoryQuery,
      response: {
        200: TimeTrackingCategoriesModel.getTimeTrackingEntriesForTimeTrackingCategoryResponse200,
        400: 'ErrorResponse',
        401: 'ErrorResponse',
        403: 'ErrorResponse',
        404: 'ErrorResponse',
        500: 'ErrorResponse',
      },
      detail: {
        tags: ['Time tracking categories'],
        summary: 'Get time tracking entries for a time tracking category',
        description:
          '<b>Required scope: </b><code>time_tracking_categories:read</code>\n\nReturns a paginated list of time tracking entries filtered by a given time tracking category.',
        operationId: 'getTimeTrackingEntriesForTimeTrackingCategory',
        security: [{ personalAccessToken: [] }, { oauth2: ['time_tracking_categories:read'] }],
      },
    },
  )
  .get('/time_tracking_categories', ({ query }) => { throw new Error('Not implemented') }, {
    query: TimeTrackingCategoriesModel.getTimeTrackingCategoriesQuery,
    response: {
      200: TimeTrackingCategoriesModel.getTimeTrackingCategoriesResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Time tracking categories'],
      summary: 'Get time tracking categories for a workspace',
      description:
        '<b>Required scope: </b><code>time_tracking_categories:read</code>\n\nReturns a paginated list of time tracking categories for a given workspace.',
      operationId: 'getTimeTrackingCategories',
      security: [{ personalAccessToken: [] }, { oauth2: ['time_tracking_categories:read'] }],
    },
  })
  .post('/time_tracking_categories', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: TimeTrackingCategoriesModel.createTimeTrackingCategoryQuery,
    body: TimeTrackingCategoriesModel.createTimeTrackingCategoryBody,
    response: {
      201: TimeTrackingCategoriesModel.createTimeTrackingCategoryResponse201,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Time tracking categories'],
      summary: 'Create a time tracking category',
      description:
        '<b>Required scope: </b><code>time_tracking_categories:write</code>\n\nCreates a new time tracking category in a given workspace.\n\nReturns the record of the newly created time tracking category.',
      operationId: 'createTimeTrackingCategory',
      security: [{ personalAccessToken: [] }, { oauth2: ['time_tracking_categories:write'] }],
    },
  })
