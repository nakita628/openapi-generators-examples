import { Elysia } from 'elysia'
import { HTTPValidationErrorSchema, ValidationErrorSchema } from '../../components/schemas'
import { RegionGridModel } from './model'

export const regionGrid = new Elysia()
  .model({ HTTPValidationError: HTTPValidationErrorSchema, ValidationError: ValidationErrorSchema })
  .delete('/:camera_name/region_grid', ({ params }) => { throw new Error('Not implemented') }, {
    params: RegionGridModel.clear_region_grid__camera_name__region_grid_deleteParams,
    response: {
      200: RegionGridModel.clear_region_grid__camera_name__region_grid_deleteResponse200,
      422: 'HTTPValidationError',
    },
    detail: {
      tags: ['Media'],
      summary: 'Clear Region Grid',
      description: '**Access:** Admin role required.\n\nClear the region grid for a camera.',
      operationId: 'clear_region_grid__camera_name__region_grid_delete',
      security: [{ frigateAdminAuth: [] }],
    },
  })
