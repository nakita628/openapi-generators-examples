import { Elysia, t } from 'elysia'
import { HTTPValidationErrorSchema, ValidationErrorSchema } from '../../components/schemas'
import { RootModel } from './model'

export const root = new Elysia()
  .model({ HTTPValidationError: HTTPValidationErrorSchema, ValidationError: ValidationErrorSchema })
  .get('/', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['App'],
      summary: 'Is Healthy',
      description: '**Access:** Public — no authentication required.',
      operationId: 'is_healthy__get',
    },
  })
  .get('/:camera_name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: RootModel.mjpeg_feed__camera_name__getParams,
    query: RootModel.mjpeg_feed__camera_name__getQuery,
    response: {
      200: RootModel.mjpeg_feed__camera_name__getResponse200,
      422: 'HTTPValidationError',
    },
    detail: {
      tags: ['Media'],
      summary: 'Mjpeg Feed',
      description:
        "**Access:** Authenticated user with access to the referenced camera.\n\nAn MJPEG stream of the camera's latest processed frame, intended for debugging only. Every frame of every open stream is color converted, annotated, resized, and JPEG encoded in Frigate's main process, which adds load to the system and can slow down Frigate's processing. It is strictly not recommended to view this stream continuously, such as on a dashboard. For live viewing, use a go2rtc restream instead. The frame rate and resolution can be raised with the fps and height parameters, for example ?fps=10&height=1080, at the cost of additional load.",
      operationId: 'mjpeg_feed__camera_name__get',
      security: [{ frigateUserAuth: [] }],
    },
  })
