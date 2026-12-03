import { Elysia, t } from 'elysia'
import {
  ClientErrorSchema,
  ShuttlePathMappingSchema,
  ShuttlePathMappingAccountSchema,
  ShuttlePathMappingAccountInputSchema,
  ShuttlePathMappingAccountLocationSchema,
  ShuttlePathMappingAccountLocationInputSchema,
  ShuttlePathMappingAccountLocationTargetInputSchema,
  ShuttlePathMappingCreateRequestSchema,
  ShuttlePathMappingLocationSchema,
  ShuttlePathMappingLocationInputSchema,
  ShuttlePathMappingSharedSpaceLocationSchema,
  ShuttlePathMappingSharedSpaceLocationInputSchema,
  ShuttlePathMappingSharedSpaceLocationTargetInputSchema,
  ShuttlePathMappingTargetLocationInputSchema,
  ShuttlePathMappingUpdateRequestSchema,
  ShuttlePathMappingsSchema,
} from '../../components/schemas'
import { ShuttlePathMappingsModel } from './model'

export const shuttlePathMappings = new Elysia()
  .model({
    ClientError: ClientErrorSchema,
    ShuttlePathMapping: ShuttlePathMappingSchema,
    ShuttlePathMappingAccount: ShuttlePathMappingAccountSchema,
    ShuttlePathMappingAccountInput: ShuttlePathMappingAccountInputSchema,
    ShuttlePathMappingAccountLocation: ShuttlePathMappingAccountLocationSchema,
    ShuttlePathMappingAccountLocationInput: ShuttlePathMappingAccountLocationInputSchema,
    ShuttlePathMappingAccountLocationTargetInput:
      ShuttlePathMappingAccountLocationTargetInputSchema,
    ShuttlePathMappingCreateRequest: ShuttlePathMappingCreateRequestSchema,
    ShuttlePathMappingLocation: ShuttlePathMappingLocationSchema,
    ShuttlePathMappingLocationInput: ShuttlePathMappingLocationInputSchema,
    ShuttlePathMappingSharedSpaceLocation: ShuttlePathMappingSharedSpaceLocationSchema,
    ShuttlePathMappingSharedSpaceLocationInput: ShuttlePathMappingSharedSpaceLocationInputSchema,
    ShuttlePathMappingSharedSpaceLocationTargetInput:
      ShuttlePathMappingSharedSpaceLocationTargetInputSchema,
    ShuttlePathMappingTargetLocationInput: ShuttlePathMappingTargetLocationInputSchema,
    ShuttlePathMappingUpdateRequest: ShuttlePathMappingUpdateRequestSchema,
    ShuttlePathMappings: ShuttlePathMappingsSchema,
  })
  .get('/shuttle_path_mappings', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ShuttlePathMappingsModel.getShuttlePathMappingsV20260Query,
    headers: ShuttlePathMappingsModel.getShuttlePathMappingsV20260Headers,
    response: {
      200: 'ShuttlePathMappings',
      400: 'ClientError',
      401: 'ClientError',
      403: 'ClientError',
      404: 'ClientError',
      429: 'ClientError',
      default: 'ClientError',
    },
    detail: {
      tags: ['Shuttle'],
      summary: 'List shuttle path mappings',
      description:
        'Returns a paginated list of path mappings for the shuttle job identified\nby `job_id`.',
      operationId: 'get_shuttle_path_mappings_v2026.0',
    },
  })
  .post('/shuttle_path_mappings', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ShuttlePathMappingsModel.postShuttlePathMappingsV20260Headers,
    body: 'ShuttlePathMappingCreateRequest',
    response: {
      201: 'ShuttlePathMapping',
      400: 'ClientError',
      401: 'ClientError',
      403: 'ClientError',
      404: 'ClientError',
      429: 'ClientError',
      default: 'ClientError',
    },
    detail: {
      tags: ['Shuttle'],
      summary: 'Create shuttle path mapping',
      description:
        'Creates a path mapping that connects a source location on the migrated\nsystem to a destination in Box for the given shuttle job.',
      operationId: 'post_shuttle_path_mappings_v2026.0',
    },
  })
  .get('/shuttle_path_mappings/:shuttle_path_mapping_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ShuttlePathMappingsModel.getShuttlePathMappingsIdV20260Params,
    headers: ShuttlePathMappingsModel.getShuttlePathMappingsIdV20260Headers,
    response: {
      200: 'ShuttlePathMapping',
      401: 'ClientError',
      403: 'ClientError',
      404: 'ClientError',
      429: 'ClientError',
      default: 'ClientError',
    },
    detail: {
      tags: ['Shuttle'],
      summary: 'Get shuttle path mapping by ID',
      description:
        'Returns details for a single shuttle path mapping identified by its ID,\nincluding the source location and destination, if any.',
      operationId: 'get_shuttle_path_mappings_id_v2026.0',
    },
  })
  .put('/shuttle_path_mappings/:shuttle_path_mapping_id', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ShuttlePathMappingsModel.putShuttlePathMappingsIdV20260Params,
    headers: ShuttlePathMappingsModel.putShuttlePathMappingsIdV20260Headers,
    body: 'ShuttlePathMappingUpdateRequest',
    response: {
      200: 'ShuttlePathMapping',
      400: 'ClientError',
      401: 'ClientError',
      403: 'ClientError',
      404: 'ClientError',
      429: 'ClientError',
      default: 'ClientError',
    },
    detail: {
      tags: ['Shuttle'],
      summary: 'Update shuttle path mapping',
      description:
        'Updates the mutable properties of an existing shuttle path mapping\nidentified by its ID. Only the fields supplied in the request body are\nchanged.',
      operationId: 'put_shuttle_path_mappings_id_v2026.0',
    },
  })
  .delete('/shuttle_path_mappings/:shuttle_path_mapping_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ShuttlePathMappingsModel.deleteShuttlePathMappingsIdV20260Params,
    headers: ShuttlePathMappingsModel.deleteShuttlePathMappingsIdV20260Headers,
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
      summary: 'Delete shuttle path mapping',
      description:
        'Permanently deletes the shuttle path mapping identified by its ID. This\ndoes not affect content that has already been migrated.',
      operationId: 'delete_shuttle_path_mappings_id_v2026.0',
    },
  })
