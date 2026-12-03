import { Elysia, t } from 'elysia'
import {
  AutocompleteSchema,
  BlueprintFileSchema,
  BlueprintImportResultSchema,
  BlueprintInstanceSchema,
  BlueprintInstanceRequestSchema,
  BlueprintInstanceStatusEnumSchema,
  GenericErrorSchema,
  LogEventSchema,
  LogLevelEnumSchema,
  MetadataSchema,
  PaginatedBlueprintInstanceListSchema,
  PaginationSchema,
  PatchedBlueprintInstanceRequestSchema,
  UsedBySchema,
  UsedByActionEnumSchema,
  ValidationErrorSchema,
} from '../../components/schemas'
import { ManagedModel } from './model'

export const managed = new Elysia()
  .model({
    Autocomplete: AutocompleteSchema,
    BlueprintFile: BlueprintFileSchema,
    BlueprintImportResult: BlueprintImportResultSchema,
    BlueprintInstance: BlueprintInstanceSchema,
    BlueprintInstanceRequest: BlueprintInstanceRequestSchema,
    BlueprintInstanceStatusEnum: BlueprintInstanceStatusEnumSchema,
    GenericError: GenericErrorSchema,
    LogEvent: LogEventSchema,
    LogLevelEnum: LogLevelEnumSchema,
    Metadata: MetadataSchema,
    PaginatedBlueprintInstanceList: PaginatedBlueprintInstanceListSchema,
    Pagination: PaginationSchema,
    PatchedBlueprintInstanceRequest: PatchedBlueprintInstanceRequestSchema,
    UsedBy: UsedBySchema,
    UsedByActionEnum: UsedByActionEnumSchema,
    ValidationError: ValidationErrorSchema,
  })
  .get('/managed/blueprints', ({ query }) => { throw new Error('Not implemented') }, {
    query: ManagedModel.managed_blueprints_listQuery,
    response: {
      200: 'PaginatedBlueprintInstanceList',
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['managed'],
      description: 'Blueprint instances',
      operationId: 'managed_blueprints_list',
      security: [{ authentik: [] }],
    },
  })
  .post('/managed/blueprints', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'BlueprintInstanceRequest',
    response: { 201: 'BlueprintInstance', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['managed'],
      description: 'Blueprint instances',
      operationId: 'managed_blueprints_create',
      security: [{ authentik: [] }],
    },
  })
  .get('/managed/blueprints/:instance_uuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: ManagedModel.managed_blueprints_retrieveParams,
    response: { 200: 'BlueprintInstance', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['managed'],
      description: 'Blueprint instances',
      operationId: 'managed_blueprints_retrieve',
      security: [{ authentik: [] }],
    },
  })
  .put('/managed/blueprints/:instance_uuid', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ManagedModel.managed_blueprints_updateParams,
    body: 'BlueprintInstanceRequest',
    response: { 200: 'BlueprintInstance', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['managed'],
      description: 'Blueprint instances',
      operationId: 'managed_blueprints_update',
      security: [{ authentik: [] }],
    },
  })
  .delete('/managed/blueprints/:instance_uuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: ManagedModel.managed_blueprints_destroyParams,
    response: { 204: t.Void(), 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['managed'],
      description: 'Blueprint instances',
      operationId: 'managed_blueprints_destroy',
      security: [{ authentik: [] }],
    },
  })
  .patch('/managed/blueprints/:instance_uuid', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ManagedModel.managed_blueprints_partial_updateParams,
    body: 'PatchedBlueprintInstanceRequest',
    response: { 200: 'BlueprintInstance', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['managed'],
      description: 'Blueprint instances',
      operationId: 'managed_blueprints_partial_update',
      security: [{ authentik: [] }],
    },
  })
  .post('/managed/blueprints/:instance_uuid/apply', ({ params }) => { throw new Error('Not implemented') }, {
    params: ManagedModel.managed_blueprints_apply_createParams,
    response: { 200: 'BlueprintInstance', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['managed'],
      description: 'Apply a blueprint',
      operationId: 'managed_blueprints_apply_create',
      security: [{ authentik: [] }],
    },
  })
  .get('/managed/blueprints/:instance_uuid/used_by', ({ params }) => { throw new Error('Not implemented') }, {
    params: ManagedModel.managed_blueprints_used_by_listParams,
    response: {
      200: ManagedModel.managed_blueprints_used_by_listResponse200,
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['managed'],
      description: 'Get a list of all objects that use this object',
      operationId: 'managed_blueprints_used_by_list',
      security: [{ authentik: [] }],
    },
  })
  .get('/managed/blueprints/available', () => { throw new Error('Not implemented') }, {
    response: {
      200: ManagedModel.managed_blueprints_available_listResponse200,
      400: 'ValidationError',
      403: 'GenericError',
    },
    detail: {
      tags: ['managed'],
      description: 'Get blueprints',
      operationId: 'managed_blueprints_available_list',
      security: [{ authentik: [] }],
    },
  })
  .post('/managed/blueprints/import', ({ body }) => { throw new Error('Not implemented') }, {
    body: ManagedModel.managed_blueprints_import_createBody,
    response: { 200: 'BlueprintImportResult', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['managed'],
      description:
        'Import blueprint from .yaml file and apply it once, without creating an instance',
      operationId: 'managed_blueprints_import_create',
      security: [{ authentik: [] }],
    },
  })
  .post('/managed/blueprints/validate', ({ body }) => { throw new Error('Not implemented') }, {
    body: ManagedModel.managed_blueprints_validate_createBody,
    response: { 200: 'BlueprintImportResult', 400: 'ValidationError', 403: 'GenericError' },
    detail: {
      tags: ['managed'],
      description: 'Validate blueprint from .yaml file and return any errors',
      operationId: 'managed_blueprints_validate_create',
      security: [{ authentik: [] }],
    },
  })
