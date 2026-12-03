import { Elysia } from 'elysia'
import { AssociationSchema, ObjectGroupSchema, ObjectTypeSchema } from '../../components/schemas'
import { AssociationsModel } from './model'

export const associations = new Elysia()
  .model({
    Association: AssociationSchema,
    ObjectGroup: ObjectGroupSchema,
    ObjectType: ObjectTypeSchema,
  })
  .get('/Associations/:ObjectId', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: AssociationsModel.getAssociationsByObjectParams,
    query: AssociationsModel.getAssociationsByObjectQuery,
    headers: AssociationsModel.getAssociationsByObjectHeaders,
    response: { 200: AssociationsModel.getAssociationsByObjectResponse200 },
    detail: {
      tags: ['Files'],
      summary: 'Retrieves an association object using a unique object ID',
      description: 'By passing in the appropriate options, you can retrieve an association',
      operationId: 'getAssociationsByObject',
      security: [{ OAuth2: ['files', 'files.read'] }],
    },
  })
  .get('/Associations/Count', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: AssociationsModel.getAssociationsCountQuery,
    headers: AssociationsModel.getAssociationsCountHeaders,
    response: { 200: AssociationsModel.getAssociationsCountResponse200 },
    detail: {
      tags: ['Files'],
      summary: 'Retrieves a count of associations for a list of objects.',
      description:
        'By passing in the appropriate options, you can retrieve the association count for objects',
      operationId: 'getAssociationsCount',
      security: [{ OAuth2: ['files', 'files.read'] }],
    },
  })
