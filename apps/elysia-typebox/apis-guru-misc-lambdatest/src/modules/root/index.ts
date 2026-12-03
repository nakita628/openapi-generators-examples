import { Elysia } from 'elysia'
import {
  AccessDeniedSchema,
  ForbiddenSchema,
  BrowsersSchema,
  ScreenshotNotFoundSchema,
  ScreenshotPayloadSchema,
  ScreenshotTestResponseSchema,
  ScreenshotTypeSchema,
  StartScreenshotBadRequestSchema,
  StartScreenshotSuccessSchema,
} from '../../components/schemas'
import { RootModel } from './model'

export const root = new Elysia()
  .model({
    AccessDenied: AccessDeniedSchema,
    Forbidden: ForbiddenSchema,
    Browsers: BrowsersSchema,
    ScreenshotNotFound: ScreenshotNotFoundSchema,
    ScreenshotPayload: ScreenshotPayloadSchema,
    ScreenshotTestResponse: ScreenshotTestResponseSchema,
    ScreenshotType: ScreenshotTypeSchema,
    StartScreenshotBadRequest: StartScreenshotBadRequestSchema,
    StartScreenshotSuccess: StartScreenshotSuccessSchema,
  })
  .post('/', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ScreenshotPayload',
    response: {
      200: 'StartScreenshotSuccess',
      400: 'StartScreenshotBadRequest',
      401: 'AccessDenied',
      403: 'Forbidden',
    },
    detail: {
      tags: ['Start Screenshot Test'],
      summary: 'Start Screenshot Test',
      description: 'Start Screenshot Test',
      operationId: 'Start Screenshot Test',
      security: [{ basicAuth: [] }],
    },
  })
  .get('/:test_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: RootModel.screenshotsParams,
    response: {
      200: 'ScreenshotTestResponse',
      401: 'AccessDenied',
      403: 'Forbidden',
      404: 'ScreenshotNotFound',
    },
    detail: {
      tags: ['Get Screenshots'],
      summary: 'Fetch specified screenshot details',
      description: 'To fetch specified screenshot details',
      operationId: 'screenshots',
      security: [{ basicAuth: [] }],
    },
  })
