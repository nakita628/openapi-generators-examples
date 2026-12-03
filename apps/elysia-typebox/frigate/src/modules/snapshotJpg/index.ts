import { Elysia } from 'elysia'
import { HTTPValidationErrorSchema, ValidationErrorSchema } from '../../components/schemas'
import { SnapshotJpgModel } from './model'

export const snapshotJpg = new Elysia()
  .model({ HTTPValidationError: HTTPValidationErrorSchema, ValidationError: ValidationErrorSchema })
  .get('/:camera_name/:label/snapshot.jpg', ({ params }) => { throw new Error('Not implemented') }, {
    params: SnapshotJpgModel.label_snapshot__camera_name___label__snapshot_jpg_getParams,
    response: {
      200: SnapshotJpgModel.label_snapshot__camera_name___label__snapshot_jpg_getResponse200,
      422: 'HTTPValidationError',
    },
    detail: {
      tags: ['Media'],
      summary: 'Label Snapshot',
      description:
        '**Access:** Authenticated user with access to the referenced camera.\n\nReturns the snapshot image from the latest event for the given camera and label combo',
      operationId: 'label_snapshot__camera_name___label__snapshot_jpg_get',
      security: [{ frigateUserAuth: [] }],
    },
  })
