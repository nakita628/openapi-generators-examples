import { Elysia } from 'elysia'
import { HTTPValidationErrorSchema, ValidationErrorSchema } from '../../components/schemas'
import { PlusModel } from './model'

export const plus = new Elysia()
  .model({ HTTPValidationError: HTTPValidationErrorSchema, ValidationError: ValidationErrorSchema })
  .get('/plus/models', ({ query }) => { throw new Error('Not implemented') }, {
    query: PlusModel.plusModels_plus_models_getQuery,
    response: { 200: PlusModel.plusModels_plus_models_getResponse200, 422: 'HTTPValidationError' },
    detail: {
      tags: ['App'],
      summary: 'Plusmodels',
      description: '**Access:** Any authenticated user.',
      operationId: 'plusModels_plus_models_get',
      security: [{ frigateUserAuth: [] }],
    },
  })
  .post('/plus/validate', () => { throw new Error('Not implemented') }, {
    response: { 200: PlusModel.validate_plus_key_plus_validate_postResponse200 },
    detail: {
      tags: ['App'],
      summary: 'Validate Plus Key',
      description:
        '**Access:** Admin role required.\n\nValidate the configured Frigate+ API key with the Frigate+ server.',
      operationId: 'validate_plus_key_plus_validate_post',
      security: [{ frigateAdminAuth: [] }],
    },
  })
  .post('/:camera_name/plus/:frame_time', ({ params }) => { throw new Error('Not implemented') }, {
    params: PlusModel.submit_recording_snapshot_to_plus__camera_name__plus__frame_time__postParams,
    response: {
      200: PlusModel.submit_recording_snapshot_to_plus__camera_name__plus__frame_time__postResponse200,
      422: 'HTTPValidationError',
    },
    detail: {
      tags: ['Media'],
      summary: 'Submit Recording Snapshot To Plus',
      description: '**Access:** Admin role required.',
      operationId: 'submit_recording_snapshot_to_plus__camera_name__plus__frame_time__post',
      security: [{ frigateAdminAuth: [] }],
    },
  })
