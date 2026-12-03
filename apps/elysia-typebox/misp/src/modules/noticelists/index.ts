import { Elysia } from 'elysia'
import {
  ApiErrorSchema,
  NotFoundApiErrorSchema,
  NoticelistSchema,
  NoticelistEntrySchema,
  NoticelistIdSchema,
  TagNameSchema,
  UnauthorizedApiErrorSchema,
} from '../../components/schemas'
import { NoticelistsModel } from './model'

export const noticelists = new Elysia()
  .model({
    ApiError: ApiErrorSchema,
    NotFoundApiError: NotFoundApiErrorSchema,
    Noticelist: NoticelistSchema,
    NoticelistEntry: NoticelistEntrySchema,
    NoticelistId: NoticelistIdSchema,
    TagName: TagNameSchema,
    UnauthorizedApiError: UnauthorizedApiErrorSchema,
  })
  .get('/noticelists', () => { throw new Error('Not implemented') }, {
    response: {
      200: NoticelistsModel.getNoticelistsResponse200,
      403: 'UnauthorizedApiError',
      404: 'NotFoundApiError',
      default: 'ApiError',
    },
    detail: {
      tags: ['Noticelists'],
      summary: 'Get a list of noticelists',
      operationId: 'getNoticelists',
    },
  })
  .get('/noticelists/view/:noticelistId', ({ params }) => { throw new Error('Not implemented') }, {
    params: NoticelistsModel.getNoticelistByIdParams,
    response: {
      200: NoticelistsModel.getNoticelistByIdResponse200,
      403: 'UnauthorizedApiError',
      404: 'NotFoundApiError',
      default: 'ApiError',
    },
    detail: {
      tags: ['Noticelists'],
      summary: 'Get a noticelist by ID',
      operationId: 'getNoticelistById',
    },
  })
  .post('/noticelists/toggleEnable/:noticelistId', ({ params }) => { throw new Error('Not implemented') }, {
    params: NoticelistsModel.toggleEnableNoticelistParams,
    response: {
      200: NoticelistsModel.toggleEnableNoticelistResponse200,
      403: 'UnauthorizedApiError',
      404: 'NotFoundApiError',
      default: 'ApiError',
    },
    detail: {
      tags: ['Noticelists'],
      summary: 'Enable/disable noticelist',
      operationId: 'toggleEnableNoticelist',
    },
  })
  .post('/noticelists/update', () => { throw new Error('Not implemented') }, {
    response: {
      200: NoticelistsModel.updateNoticelistsResponse200,
      403: 'UnauthorizedApiError',
      404: 'NotFoundApiError',
      default: 'ApiError',
    },
    detail: {
      tags: ['Noticelists'],
      summary: 'Update noticelists',
      operationId: 'updateNoticelists',
    },
  })
