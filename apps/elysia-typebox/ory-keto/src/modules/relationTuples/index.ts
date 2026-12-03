import { Elysia } from 'elysia'
import {
  BatchCheckPermissionBodySchema,
  BatchCheckPermissionResultSchema,
  CheckPermissionResultSchema,
  CheckPermissionResultWithErrorSchema,
  ErrorGenericSchema,
  ExpandedPermissionTreeSchema,
  GenericErrorSchema,
  PostCheckPermissionBodySchema,
  PostCheckPermissionOrErrorBodySchema,
  RelationshipSchema,
  RelationshipsSchema,
  SubjectSetSchema,
} from '../../components/schemas'
import { RelationTuplesModel } from './model'

export const relationTuples = new Elysia()
  .model({
    BatchCheckPermissionBody: BatchCheckPermissionBodySchema,
    BatchCheckPermissionResult: BatchCheckPermissionResultSchema,
    CheckPermissionResult: CheckPermissionResultSchema,
    CheckPermissionResultWithError: CheckPermissionResultWithErrorSchema,
    ErrorGeneric: ErrorGenericSchema,
    ExpandedPermissionTree: ExpandedPermissionTreeSchema,
    GenericError: GenericErrorSchema,
    PostCheckPermissionBody: PostCheckPermissionBodySchema,
    PostCheckPermissionOrErrorBody: PostCheckPermissionOrErrorBodySchema,
    Relationship: RelationshipSchema,
    Relationships: RelationshipsSchema,
    SubjectSet: SubjectSetSchema,
  })
  .get('/relation-tuples', ({ query }) => { throw new Error('Not implemented') }, {
    query: RelationTuplesModel.getRelationshipsQuery,
    response: { 200: 'Relationships', 404: 'ErrorGeneric', default: 'ErrorGeneric' },
    detail: {
      tags: ['relationship'],
      summary: 'Query relationships',
      description:
        'Get all relationships that match the query. Only the namespace field is required.',
      operationId: 'getRelationships',
    },
  })
  .post('/relation-tuples/batch/check', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: RelationTuplesModel.batchCheckPermissionQuery,
    body: 'BatchCheckPermissionBody',
    response: { 200: 'BatchCheckPermissionResult', 400: 'ErrorGeneric', default: 'ErrorGeneric' },
    detail: {
      tags: ['permission'],
      summary: 'Batch check permissions',
      description:
        'To learn how relationship tuples and the check works, head over to [the documentation](https://www.ory.com/docs/keto/concepts/api-overview).',
      operationId: 'batchCheckPermission',
    },
  })
  .get('/relation-tuples/check', ({ query }) => { throw new Error('Not implemented') }, {
    query: RelationTuplesModel.checkPermissionOrErrorQuery,
    response: {
      200: 'CheckPermissionResult',
      400: 'ErrorGeneric',
      403: 'CheckPermissionResult',
      default: 'ErrorGeneric',
    },
    detail: {
      tags: ['permission'],
      summary: 'Check a permission',
      description:
        'To learn how relationship tuples and the check works, head over to [the documentation](https://www.ory.com/docs/keto/concepts/api-overview).',
      operationId: 'checkPermissionOrError',
    },
  })
  .post('/relation-tuples/check', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: RelationTuplesModel.postCheckPermissionOrErrorQuery,
    body: 'PostCheckPermissionOrErrorBody',
    response: {
      200: 'CheckPermissionResult',
      400: 'ErrorGeneric',
      403: 'CheckPermissionResult',
      default: 'ErrorGeneric',
    },
    detail: {
      tags: ['permission'],
      summary: 'Check a permission',
      description:
        'To learn how relationship tuples and the check works, head over to [the documentation](https://www.ory.com/docs/keto/concepts/api-overview).',
      operationId: 'postCheckPermissionOrError',
    },
  })
  .get('/relation-tuples/check/openapi', ({ query }) => { throw new Error('Not implemented') }, {
    query: RelationTuplesModel.checkPermissionQuery,
    response: { 200: 'CheckPermissionResult', 400: 'ErrorGeneric', default: 'ErrorGeneric' },
    detail: {
      tags: ['permission'],
      summary: 'Check a permission',
      description:
        'To learn how relationship tuples and the check works, head over to [the documentation](https://www.ory.com/docs/keto/concepts/api-overview).',
      operationId: 'checkPermission',
    },
  })
  .post('/relation-tuples/check/openapi', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: RelationTuplesModel.postCheckPermissionQuery,
    body: 'PostCheckPermissionBody',
    response: { 200: 'CheckPermissionResult', 400: 'ErrorGeneric', default: 'ErrorGeneric' },
    detail: {
      tags: ['permission'],
      summary: 'Check a permission',
      description:
        'To learn how relationship tuples and the check works, head over to [the documentation](https://www.ory.com/docs/keto/concepts/api-overview).',
      operationId: 'postCheckPermission',
    },
  })
  .get('/relation-tuples/expand', ({ query }) => { throw new Error('Not implemented') }, {
    query: RelationTuplesModel.expandPermissionsQuery,
    response: {
      200: 'ExpandedPermissionTree',
      400: 'ErrorGeneric',
      404: 'ErrorGeneric',
      default: 'ErrorGeneric',
    },
    detail: {
      tags: ['permission'],
      summary: 'Expand a Relationship into permissions.',
      description: 'Use this endpoint to expand a relationship tuple into permissions.',
      operationId: 'expandPermissions',
    },
  })
