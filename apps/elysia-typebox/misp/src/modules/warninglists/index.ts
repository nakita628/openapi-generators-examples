import { Elysia } from 'elysia'
import {
  ApiErrorSchema,
  NotFoundApiErrorSchema,
  UnauthorizedApiErrorSchema,
  WarninglistSchema,
  WarninglistEntrySchema,
  WarninglistIdSchema,
} from '../../components/schemas'
import { WarninglistsModel } from './model'

export const warninglists = new Elysia()
  .model({
    ApiError: ApiErrorSchema,
    NotFoundApiError: NotFoundApiErrorSchema,
    UnauthorizedApiError: UnauthorizedApiErrorSchema,
    Warninglist: WarninglistSchema,
    WarninglistEntry: WarninglistEntrySchema,
    WarninglistId: WarninglistIdSchema,
  })
  .get('/warninglists', () => { throw new Error('Not implemented') }, {
    response: {
      200: WarninglistsModel.getWarninglistsResponse200,
      403: 'UnauthorizedApiError',
      404: 'NotFoundApiError',
      default: 'ApiError',
    },
    detail: {
      tags: ['Warninglists'],
      summary: 'Get a list of warninglists',
      operationId: 'getWarninglists',
    },
  })
  .post('/warninglists', ({ body }) => { throw new Error('Not implemented') }, {
    body: WarninglistsModel.searchWarninglistsBody,
    response: {
      200: WarninglistsModel.searchWarninglistsResponse200,
      403: 'UnauthorizedApiError',
      404: 'NotFoundApiError',
      default: 'ApiError',
    },
    detail: {
      tags: ['Warninglists'],
      summary: 'Search warninglists',
      operationId: 'searchWarninglists',
    },
  })
  .post('/warninglists/toggleEnable', ({ body }) => { throw new Error('Not implemented') }, {
    body: WarninglistsModel.toggleEnableWarninglistBody,
    response: {
      200: WarninglistsModel.toggleEnableWarninglistResponse200,
      403: 'UnauthorizedApiError',
      404: 'NotFoundApiError',
      default: 'ApiError',
    },
    detail: {
      tags: ['Warninglists'],
      summary: 'Enable/disable warninglists',
      operationId: 'toggleEnableWarninglist',
    },
  })
  .get('/warninglists/view/:warninglistId', ({ params }) => { throw new Error('Not implemented') }, {
    params: WarninglistsModel.getWarninglistByIdParams,
    response: {
      200: WarninglistsModel.getWarninglistByIdResponse200,
      403: 'UnauthorizedApiError',
      404: 'NotFoundApiError',
      default: 'ApiError',
    },
    detail: {
      tags: ['Warninglists'],
      summary: 'Get warninglist by ID',
      operationId: 'getWarninglistById',
    },
  })
  .post('/warninglists/checkValue', ({ body }) => { throw new Error('Not implemented') }, {
    body: WarninglistsModel.checkValueWarninglistsMatchesBody,
    response: {
      200: WarninglistsModel.checkValueWarninglistsMatchesResponse200,
      403: 'UnauthorizedApiError',
      404: 'NotFoundApiError',
      default: 'ApiError',
    },
    detail: {
      tags: ['Warninglists'],
      summary: 'Check if a list of values matches any warninglists',
      operationId: 'checkValueWarninglistsMatches',
    },
  })
  .post('/warninglists/update', () => { throw new Error('Not implemented') }, {
    response: {
      200: WarninglistsModel.updateWarninglistsResponse200,
      403: 'UnauthorizedApiError',
      404: 'NotFoundApiError',
      default: 'ApiError',
    },
    detail: {
      tags: ['Warninglists'],
      summary: 'Update warninglists',
      operationId: 'updateWarninglists',
    },
  })
