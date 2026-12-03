import { Elysia, t } from 'elysia'
import {
  CreateRelationshipBodySchema,
  ErrorGenericSchema,
  GenericErrorSchema,
  RelationshipSchema,
  RelationshipPatchSchema,
  SubjectSetSchema,
} from '../../components/schemas'
import { AdminModel } from './model'

export const admin = new Elysia()
  .model({
    CreateRelationshipBody: CreateRelationshipBodySchema,
    ErrorGeneric: ErrorGenericSchema,
    GenericError: GenericErrorSchema,
    Relationship: RelationshipSchema,
    RelationshipPatch: RelationshipPatchSchema,
    SubjectSet: SubjectSetSchema,
  })
  .put('/admin/relation-tuples', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateRelationshipBody',
    response: { 201: 'Relationship', 400: 'ErrorGeneric', default: 'ErrorGeneric' },
    detail: {
      tags: ['relationship'],
      summary: 'Create a Relationship',
      description: 'Use this endpoint to create a relationship.',
      operationId: 'createRelationship',
    },
  })
  .delete('/admin/relation-tuples', ({ query }) => { throw new Error('Not implemented') }, {
    query: AdminModel.deleteRelationshipsQuery,
    response: { 204: t.Void(), 400: 'ErrorGeneric', default: 'ErrorGeneric' },
    detail: {
      tags: ['relationship'],
      summary: 'Delete Relationships',
      description: 'Use this endpoint to delete relationships',
      operationId: 'deleteRelationships',
    },
  })
  .patch('/admin/relation-tuples', ({ body }) => { throw new Error('Not implemented') }, {
    body: AdminModel.patchRelationshipsBody,
    response: { 204: t.Void(), 400: 'ErrorGeneric', 404: 'ErrorGeneric', default: 'ErrorGeneric' },
    detail: {
      tags: ['relationship'],
      summary: 'Patch Multiple Relationships',
      description: 'Use this endpoint to patch one or more relationships.',
      operationId: 'patchRelationships',
    },
  })
