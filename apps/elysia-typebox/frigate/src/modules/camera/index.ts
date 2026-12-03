import { Elysia } from 'elysia'
import {
  CameraSetBodySchema,
  HTTPValidationErrorSchema,
  ValidationErrorSchema,
} from '../../components/schemas'
import { CameraModel } from './model'

export const camera = new Elysia()
  .model({
    CameraSetBody: CameraSetBodySchema,
    HTTPValidationError: HTTPValidationErrorSchema,
    ValidationError: ValidationErrorSchema,
  })
  .put('/camera/:camera_name/set/:feature/:sub_command', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: CameraModel.camera_set_camera__camera_name__set__feature___sub_command__putParams,
    body: 'CameraSetBody',
    response: {
      200: CameraModel.camera_set_camera__camera_name__set__feature___sub_command__putResponse200,
      422: 'HTTPValidationError',
    },
    detail: {
      tags: ['Camera'],
      summary: 'Camera Set',
      description:
        '**Access:** Admin role required.\n\nSet a camera feature state. Use camera_name=\'*\' to target all cameras.\n\nThe value to set is sent in the request body as `{"value": "<value>"}`.\n\n| Feature | Accepted values |\n| --- | --- |\n| `enabled` | `ON`, `OFF` |\n| `detect` | `ON`, `OFF` |\n| `motion` | `ON`, `OFF` |\n| `recordings` | `ON`, `OFF` |\n| `snapshots` | `ON`, `OFF` |\n| `audio` | `ON`, `OFF` |\n| `audio_transcription` | `ON`, `OFF` |\n| `notifications` | `ON`, `OFF` |\n| `review_alerts` | `ON`, `OFF` |\n| `review_detections` | `ON`, `OFF` |\n| `object_descriptions` | `ON`, `OFF` |\n| `review_descriptions` | `ON`, `OFF` |\n| `improve_contrast` | `ON`, `OFF` |\n| `ptz_autotracker` | `ON`, `OFF` |\n| `birdseye` | `ON`, `OFF` |\n| `birdseye_modes` | `CONTINUOUS`, `MOTION`, `ALL_OBJECTS`, `ALERTS`, `DETECTIONS`, `NONE`, or a comma-separated combination |\n| `motion_contour_area` | integer |\n| `motion_threshold` | integer |\n| `motion_mask` | `ON`, `OFF` |\n| `object_mask` | `ON`, `OFF` |\n| `zone` | `ON`, `OFF` |\n| `profile` | a profile name, or `none` to deactivate |\n\n`motion_mask`, `object_mask`, and `zone` require the `sub_command` path\nparameter to be set to the name of the mask or zone. All other features\nreject a sub-command.\n\n`profile` applies globally rather than per camera, so it requires\n`camera_name` to be `*`.\n\nThese features map to the equivalent MQTT topics, which document the\nbehavior of each value in more detail.',
      operationId: 'camera_set_camera__camera_name__set__feature___sub_command__put',
      security: [{ frigateAdminAuth: [] }],
    },
  })
  .put('/camera/:camera_name/set/:feature', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: CameraModel.camera_set_camera__camera_name__set__feature__putParams,
    query: CameraModel.camera_set_camera__camera_name__set__feature__putQuery,
    body: 'CameraSetBody',
    response: {
      200: CameraModel.camera_set_camera__camera_name__set__feature__putResponse200,
      422: 'HTTPValidationError',
    },
    detail: {
      tags: ['Camera'],
      summary: 'Camera Set',
      description:
        '**Access:** Admin role required.\n\nSet a camera feature state. Use camera_name=\'*\' to target all cameras.\n\nThe value to set is sent in the request body as `{"value": "<value>"}`.\n\n| Feature | Accepted values |\n| --- | --- |\n| `enabled` | `ON`, `OFF` |\n| `detect` | `ON`, `OFF` |\n| `motion` | `ON`, `OFF` |\n| `recordings` | `ON`, `OFF` |\n| `snapshots` | `ON`, `OFF` |\n| `audio` | `ON`, `OFF` |\n| `audio_transcription` | `ON`, `OFF` |\n| `notifications` | `ON`, `OFF` |\n| `review_alerts` | `ON`, `OFF` |\n| `review_detections` | `ON`, `OFF` |\n| `object_descriptions` | `ON`, `OFF` |\n| `review_descriptions` | `ON`, `OFF` |\n| `improve_contrast` | `ON`, `OFF` |\n| `ptz_autotracker` | `ON`, `OFF` |\n| `birdseye` | `ON`, `OFF` |\n| `birdseye_modes` | `CONTINUOUS`, `MOTION`, `ALL_OBJECTS`, `ALERTS`, `DETECTIONS`, `NONE`, or a comma-separated combination |\n| `motion_contour_area` | integer |\n| `motion_threshold` | integer |\n| `motion_mask` | `ON`, `OFF` |\n| `object_mask` | `ON`, `OFF` |\n| `zone` | `ON`, `OFF` |\n| `profile` | a profile name, or `none` to deactivate |\n\n`motion_mask`, `object_mask`, and `zone` require the `sub_command` path\nparameter to be set to the name of the mask or zone. All other features\nreject a sub-command.\n\n`profile` applies globally rather than per camera, so it requires\n`camera_name` to be `*`.\n\nThese features map to the equivalent MQTT topics, which document the\nbehavior of each value in more detail.',
      operationId: 'camera_set_camera__camera_name__set__feature__put',
      security: [{ frigateAdminAuth: [] }],
    },
  })
