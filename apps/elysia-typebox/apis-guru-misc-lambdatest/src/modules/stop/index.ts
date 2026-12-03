import { Elysia } from 'elysia'
import {
  AccessDeniedSchema,
  ForbiddenSchema,
  StopScreenshotNotFoundSchema,
  StopScreenshotSuccessSchema,
} from '../../components/schemas'
import { StopModel } from './model'

export const stop = new Elysia()
  .model({
    AccessDenied: AccessDeniedSchema,
    Forbidden: ForbiddenSchema,
    StopScreenshotNotFound: StopScreenshotNotFoundSchema,
    StopScreenshotSuccess: StopScreenshotSuccessSchema,
  })
  .put('/stop/:test_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: StopModel.stopScreenshotsTestParams,
    response: {
      200: 'StopScreenshotSuccess',
      401: 'AccessDenied',
      403: 'Forbidden',
      404: 'StopScreenshotNotFound',
    },
    detail: {
      tags: ['Stop Screenshot Test'],
      summary: 'Stop specified screenshot test',
      description: 'Stop specified screenshot test',
      operationId: 'stop screenshots test',
      security: [{ basicAuth: [] }],
    },
  })
