import { Elysia } from 'elysia'
import { HTTPValidationErrorSchema, ValidationErrorSchema } from '../../components/schemas'
import { FfprobeModel } from './model'

export const ffprobe = new Elysia()
  .model({ HTTPValidationError: HTTPValidationErrorSchema, ValidationError: ValidationErrorSchema })
  .get('/ffprobe', ({ query }) => { throw new Error('Not implemented') }, {
    query: FfprobeModel.ffprobe_ffprobe_getQuery,
    response: { 200: FfprobeModel.ffprobe_ffprobe_getResponse200, 422: 'HTTPValidationError' },
    detail: {
      tags: ['Camera'],
      summary: 'Ffprobe',
      description: '**Access:** Admin role required.',
      operationId: 'ffprobe_ffprobe_get',
      security: [{ frigateAdminAuth: [] }],
    },
  })
  .get('/ffprobe/snapshot', ({ query }) => { throw new Error('Not implemented') }, {
    query: FfprobeModel.ffprobe_snapshot_ffprobe_snapshot_getQuery,
    response: {
      200: FfprobeModel.ffprobe_snapshot_ffprobe_snapshot_getResponse200,
      422: 'HTTPValidationError',
    },
    detail: {
      tags: ['Camera'],
      summary: 'Ffprobe Snapshot',
      description:
        '**Access:** Admin role required.\n\nGet a snapshot from a stream URL using ffmpeg.',
      operationId: 'ffprobe_snapshot_ffprobe_snapshot_get',
      security: [{ frigateAdminAuth: [] }],
    },
  })
