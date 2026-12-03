import { Elysia } from 'elysia'
import { HTTPValidationErrorSchema, ValidationErrorSchema } from '../../components/schemas'
import { StartModel } from './model'

export const start = new Elysia()
  .model({ HTTPValidationError: HTTPValidationErrorSchema, ValidationError: ValidationErrorSchema })
  .get('/:camera_name/start/:start_ts/end/:end_ts/clip.mp4', ({ params }) => { throw new Error('Not implemented') }, {
    params:
      StartModel.recording_clip__camera_name__start__start_ts__end__end_ts__clip_mp4_getParams,
    response: {
      200: StartModel.recording_clip__camera_name__start__start_ts__end__end_ts__clip_mp4_getResponse200,
      422: 'HTTPValidationError',
    },
    detail: {
      tags: ['Media'],
      summary: 'Recording Clip',
      description:
        '**Access:** Authenticated user with access to the referenced camera.\n\nFor iOS devices, use the master.m3u8 HLS link instead of clip.mp4. Safari does not reliably process progressive mp4 files.',
      operationId: 'recording_clip__camera_name__start__start_ts__end__end_ts__clip_mp4_get',
      security: [{ frigateUserAuth: [] }],
    },
  })
  .get('/:camera_name/start/:start_ts/end/:end_ts/preview.gif', ({ params, query }) => { throw new Error('Not implemented') }, {
    params:
      StartModel.preview_gif__camera_name__start__start_ts__end__end_ts__preview_gif_getParams,
    query: StartModel.preview_gif__camera_name__start__start_ts__end__end_ts__preview_gif_getQuery,
    response: {
      200: StartModel.preview_gif__camera_name__start__start_ts__end__end_ts__preview_gif_getResponse200,
      422: 'HTTPValidationError',
    },
    detail: {
      tags: ['Media'],
      summary: 'Preview Gif',
      description: '**Access:** Authenticated user with access to the referenced camera.',
      operationId: 'preview_gif__camera_name__start__start_ts__end__end_ts__preview_gif_get',
      security: [{ frigateUserAuth: [] }],
    },
  })
  .get('/:camera_name/start/:start_ts/end/:end_ts/preview.mp4', ({ params, query }) => { throw new Error('Not implemented') }, {
    params:
      StartModel.preview_mp4__camera_name__start__start_ts__end__end_ts__preview_mp4_getParams,
    query: StartModel.preview_mp4__camera_name__start__start_ts__end__end_ts__preview_mp4_getQuery,
    response: {
      200: StartModel.preview_mp4__camera_name__start__start_ts__end__end_ts__preview_mp4_getResponse200,
      422: 'HTTPValidationError',
    },
    detail: {
      tags: ['Media'],
      summary: 'Preview Mp4',
      description: '**Access:** Authenticated user with access to the referenced camera.',
      operationId: 'preview_mp4__camera_name__start__start_ts__end__end_ts__preview_mp4_get',
      security: [{ frigateUserAuth: [] }],
    },
  })
