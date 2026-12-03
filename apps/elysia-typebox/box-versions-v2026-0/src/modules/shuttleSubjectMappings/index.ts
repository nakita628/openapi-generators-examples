import { Elysia, t } from 'elysia'
import {
  ClientErrorSchema,
  ShuttleSubjectSchema,
  ShuttleSubjectMappingSchema,
  ShuttleSubjectMappingCreateRequestSchema,
  ShuttleSubjectMappingUpdateRequestSchema,
  ShuttleSubjectMappingsSchema,
  ShuttleSubjectRoleSchema,
  ShuttleTargetSubjectSchema,
  ShuttleTargetSubjectInputSchema,
} from '../../components/schemas'
import { ShuttleSubjectMappingsModel } from './model'

export const shuttleSubjectMappings = new Elysia()
  .model({
    ClientError: ClientErrorSchema,
    ShuttleSubject: ShuttleSubjectSchema,
    ShuttleSubjectMapping: ShuttleSubjectMappingSchema,
    ShuttleSubjectMappingCreateRequest: ShuttleSubjectMappingCreateRequestSchema,
    ShuttleSubjectMappingUpdateRequest: ShuttleSubjectMappingUpdateRequestSchema,
    ShuttleSubjectMappings: ShuttleSubjectMappingsSchema,
    ShuttleSubjectRole: ShuttleSubjectRoleSchema,
    ShuttleTargetSubject: ShuttleTargetSubjectSchema,
    ShuttleTargetSubjectInput: ShuttleTargetSubjectInputSchema,
  })
  .get('/shuttle_subject_mappings', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ShuttleSubjectMappingsModel.getShuttleSubjectMappingsV20260Query,
    headers: ShuttleSubjectMappingsModel.getShuttleSubjectMappingsV20260Headers,
    response: {
      200: 'ShuttleSubjectMappings',
      400: 'ClientError',
      401: 'ClientError',
      403: 'ClientError',
      404: 'ClientError',
      429: 'ClientError',
      default: 'ClientError',
    },
    detail: {
      tags: ['Shuttle'],
      summary: 'List shuttle subject mappings',
      description:
        'Returns a paginated list of subject mappings for the shuttle job identified\nby `job_id`.',
      operationId: 'get_shuttle_subject_mappings_v2026.0',
    },
  })
  .post('/shuttle_subject_mappings', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ShuttleSubjectMappingsModel.postShuttleSubjectMappingsV20260Headers,
    body: 'ShuttleSubjectMappingCreateRequest',
    response: {
      201: 'ShuttleSubjectMapping',
      400: 'ClientError',
      401: 'ClientError',
      403: 'ClientError',
      404: 'ClientError',
      409: 'ClientError',
      429: 'ClientError',
      default: 'ClientError',
    },
    detail: {
      tags: ['Shuttle'],
      summary: 'Create shuttle subject mapping',
      description:
        'Creates a subject mapping that connects a discovered source subject to a\nBox user or group for the given shuttle job.',
      operationId: 'post_shuttle_subject_mappings_v2026.0',
    },
  })
  .get('/shuttle_subject_mappings/:shuttle_subject_mapping_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ShuttleSubjectMappingsModel.getShuttleSubjectMappingsIdV20260Params,
    headers: ShuttleSubjectMappingsModel.getShuttleSubjectMappingsIdV20260Headers,
    response: {
      200: 'ShuttleSubjectMapping',
      401: 'ClientError',
      403: 'ClientError',
      404: 'ClientError',
      429: 'ClientError',
      default: 'ClientError',
    },
    detail: {
      tags: ['Shuttle'],
      summary: 'Get shuttle subject mapping by ID',
      description:
        'Returns details for a single shuttle subject mapping identified by its ID,\nincluding the source subject and Box target, if any.',
      operationId: 'get_shuttle_subject_mappings_id_v2026.0',
    },
  })
  .put('/shuttle_subject_mappings/:shuttle_subject_mapping_id', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ShuttleSubjectMappingsModel.putShuttleSubjectMappingsIdV20260Params,
    headers: ShuttleSubjectMappingsModel.putShuttleSubjectMappingsIdV20260Headers,
    body: 'ShuttleSubjectMappingUpdateRequest',
    response: {
      200: 'ShuttleSubjectMapping',
      400: 'ClientError',
      401: 'ClientError',
      403: 'ClientError',
      404: 'ClientError',
      429: 'ClientError',
      default: 'ClientError',
    },
    detail: {
      tags: ['Shuttle'],
      summary: 'Update shuttle subject mapping',
      description:
        'Updates the mutable properties of an existing shuttle subject mapping\nidentified by its ID. Only the fields supplied in the request body are\nchanged.',
      operationId: 'put_shuttle_subject_mappings_id_v2026.0',
    },
  })
  .delete('/shuttle_subject_mappings/:shuttle_subject_mapping_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ShuttleSubjectMappingsModel.deleteShuttleSubjectMappingsIdV20260Params,
    headers: ShuttleSubjectMappingsModel.deleteShuttleSubjectMappingsIdV20260Headers,
    response: {
      204: t.Void(),
      401: 'ClientError',
      403: 'ClientError',
      404: 'ClientError',
      429: 'ClientError',
      default: 'ClientError',
    },
    detail: {
      tags: ['Shuttle'],
      summary: 'Delete shuttle subject mapping',
      description: 'Permanently deletes the shuttle subject mapping identified by its ID.',
      operationId: 'delete_shuttle_subject_mappings_id_v2026.0',
    },
  })
