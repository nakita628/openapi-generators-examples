import { Elysia } from 'elysia'
import { HTTPValidationErrorSchema, ValidationErrorSchema } from '../../components/schemas'
import { GridJpgModel } from './model'

export const gridJpg = new Elysia()
  .model({ HTTPValidationError: HTTPValidationErrorSchema, ValidationError: ValidationErrorSchema })
  .get('/:camera_name/grid.jpg', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: GridJpgModel.grid_snapshot__camera_name__grid_jpg_getParams,
    query: GridJpgModel.grid_snapshot__camera_name__grid_jpg_getQuery,
    response: {
      200: GridJpgModel.grid_snapshot__camera_name__grid_jpg_getResponse200,
      422: 'HTTPValidationError',
    },
    detail: {
      tags: ['Media'],
      summary: 'Grid Snapshot',
      description: '**Access:** Authenticated user with access to the referenced camera.',
      operationId: 'grid_snapshot__camera_name__grid_jpg_get',
      security: [{ frigateUserAuth: [] }],
    },
  })
