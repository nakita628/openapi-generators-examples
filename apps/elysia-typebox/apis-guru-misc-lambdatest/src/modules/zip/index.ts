import { Elysia } from 'elysia'
import {
  AccessDeniedSchema,
  ForbiddenSchema,
  ScreenshotNotFoundSchema,
  ZippedScreenshotsSuccessSchema,
} from '../../components/schemas'
import { ZipModel } from './model'

export const zip = new Elysia()
  .model({
    AccessDenied: AccessDeniedSchema,
    Forbidden: ForbiddenSchema,
    ScreenshotNotFound: ScreenshotNotFoundSchema,
    ZippedScreenshotsSuccess: ZippedScreenshotsSuccessSchema,
  })
  .get('/:test_id/zip', ({ params }) => { throw new Error('Not implemented') }, {
    params: ZipModel.ZippedScreenshotsParams,
    response: {
      200: 'ZippedScreenshotsSuccess',
      401: 'AccessDenied',
      403: 'Forbidden',
      404: 'ScreenshotNotFound',
    },
    detail: {
      tags: ['Get Zipped Screenshots'],
      summary: 'Fetch Zipped Screenshots',
      description: 'Fetch Zipped Screenshots',
      operationId: 'ZippedScreenshots',
      security: [{ basicAuth: [] }],
    },
  })
