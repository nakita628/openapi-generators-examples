import { Elysia } from 'elysia'
import {
  EmptySchema,
  GoogleFirestoreAdminV1beta2FieldSchema,
  GoogleFirestoreAdminV1beta2IndexSchema,
  GoogleFirestoreAdminV1beta2IndexConfigSchema,
  GoogleFirestoreAdminV1beta2IndexFieldSchema,
  GoogleFirestoreAdminV1beta2ListFieldsResponseSchema,
  GoogleFirestoreAdminV1beta2ListIndexesResponseSchema,
  GoogleLongrunningOperationSchema,
  StatusSchema,
} from '../../components/schemas'
import { V1beta2Model } from './model'

export const v1beta2 = new Elysia()
  .model({
    Empty: EmptySchema,
    GoogleFirestoreAdminV1beta2Field: GoogleFirestoreAdminV1beta2FieldSchema,
    GoogleFirestoreAdminV1beta2Index: GoogleFirestoreAdminV1beta2IndexSchema,
    GoogleFirestoreAdminV1beta2IndexConfig: GoogleFirestoreAdminV1beta2IndexConfigSchema,
    GoogleFirestoreAdminV1beta2IndexField: GoogleFirestoreAdminV1beta2IndexFieldSchema,
    GoogleFirestoreAdminV1beta2ListFieldsResponse:
      GoogleFirestoreAdminV1beta2ListFieldsResponseSchema,
    GoogleFirestoreAdminV1beta2ListIndexesResponse:
      GoogleFirestoreAdminV1beta2ListIndexesResponseSchema,
    GoogleLongrunningOperation: GoogleLongrunningOperationSchema,
    Status: StatusSchema,
  })
  .get('/v1beta2/:parent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta2Model.firestoreProjectsDatabasesCollectionGroupsIndexesGetParams,
    query: V1beta2Model.firestoreProjectsDatabasesCollectionGroupsIndexesGetQuery,
    response: { 200: 'GoogleFirestoreAdminV1beta2Index' },
    detail: {
      tags: ['projects'],
      description: 'Gets a composite index.',
      operationId: 'firestore.projects.databases.collectionGroups.indexes.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/datastore'],
          Oauth2c: ['https://www.googleapis.com/auth/datastore'],
        },
      ],
    },
  })
  .delete('/v1beta2/:parent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta2Model.firestoreProjectsDatabasesCollectionGroupsIndexesDeleteParams,
    query: V1beta2Model.firestoreProjectsDatabasesCollectionGroupsIndexesDeleteQuery,
    response: { 200: 'Empty' },
    detail: {
      tags: ['projects'],
      description: 'Deletes a composite index.',
      operationId: 'firestore.projects.databases.collectionGroups.indexes.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/datastore'],
          Oauth2c: ['https://www.googleapis.com/auth/datastore'],
        },
      ],
    },
  })
  .patch('/v1beta2/:parent', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1beta2Model.firestoreProjectsDatabasesCollectionGroupsFieldsPatchParams,
    query: V1beta2Model.firestoreProjectsDatabasesCollectionGroupsFieldsPatchQuery,
    body: 'GoogleFirestoreAdminV1beta2Field',
    response: { 200: 'GoogleLongrunningOperation' },
    detail: {
      tags: ['projects'],
      description:
        'Updates a field configuration. Currently, field updates apply only to single field index configuration. However, calls to FirestoreAdmin.UpdateField should provide a field mask to avoid changing any configuration that the caller isn\'t aware of. The field mask should be specified as: `{ paths: "index_config" }`. This call returns a google.longrunning.Operation which may be used to track the status of the field update. The metadata for the operation will be the type FieldOperationMetadata. To configure the default field settings for the database, use the special `Field` with resource name: `projects/{project_id}/databases/{database_id}/collectionGroups/__default__/fields/*`.',
      operationId: 'firestore.projects.databases.collectionGroups.fields.patch',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/datastore'],
          Oauth2c: ['https://www.googleapis.com/auth/datastore'],
        },
      ],
    },
  })
  .get('/v1beta2/:parent/fields', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta2Model.firestoreProjectsDatabasesCollectionGroupsFieldsListParams,
    query: V1beta2Model.firestoreProjectsDatabasesCollectionGroupsFieldsListQuery,
    response: { 200: 'GoogleFirestoreAdminV1beta2ListFieldsResponse' },
    detail: {
      tags: ['projects'],
      description:
        'Lists the field configuration and metadata for this database. Currently, FirestoreAdmin.ListFields only supports listing fields that have been explicitly overridden. To issue this query, call FirestoreAdmin.ListFields with the filter set to `indexConfig.usesAncestorConfig:false`.',
      operationId: 'firestore.projects.databases.collectionGroups.fields.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/datastore'],
          Oauth2c: ['https://www.googleapis.com/auth/datastore'],
        },
      ],
    },
  })
  .get('/v1beta2/:parent/indexes', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta2Model.firestoreProjectsDatabasesCollectionGroupsIndexesListParams,
    query: V1beta2Model.firestoreProjectsDatabasesCollectionGroupsIndexesListQuery,
    response: { 200: 'GoogleFirestoreAdminV1beta2ListIndexesResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists composite indexes.',
      operationId: 'firestore.projects.databases.collectionGroups.indexes.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/datastore'],
          Oauth2c: ['https://www.googleapis.com/auth/datastore'],
        },
      ],
    },
  })
  .post('/v1beta2/:parent/indexes', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1beta2Model.firestoreProjectsDatabasesCollectionGroupsIndexesCreateParams,
    query: V1beta2Model.firestoreProjectsDatabasesCollectionGroupsIndexesCreateQuery,
    body: 'GoogleFirestoreAdminV1beta2Index',
    response: { 200: 'GoogleLongrunningOperation' },
    detail: {
      tags: ['projects'],
      description:
        'Creates a composite index. This returns a google.longrunning.Operation which may be used to track the status of the creation. The metadata for the operation will be the type IndexOperationMetadata.',
      operationId: 'firestore.projects.databases.collectionGroups.indexes.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/datastore'],
          Oauth2c: ['https://www.googleapis.com/auth/datastore'],
        },
      ],
    },
  })
