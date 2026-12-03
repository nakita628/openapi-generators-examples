import { Elysia, t } from 'elysia'
import {
  AssociationDefinitionSchema,
  AssociationDefinitionEggSchema,
  CollectionResponseObjectSchemaNoPagingSchema,
  ObjectSchemaSchema,
  ObjectSchemaBatchReadRequestSchema,
  ObjectSchemaEggSchema,
  ObjectTypeDefinitionSchema,
  ObjectTypeDefinitionLabelsSchema,
  ObjectTypeDefinitionPatchSchema,
  ObjectTypePropertyCreateSchema,
  OptionSchema,
  OptionInputSchema,
  PropertySchema,
  PropertyModificationMetadataSchema,
} from '../../components/schemas'
import { CrmObjectSchemasModel } from './model'

export const crmObjectSchemas = new Elysia()
  .model({
    AssociationDefinition: AssociationDefinitionSchema,
    AssociationDefinitionEgg: AssociationDefinitionEggSchema,
    CollectionResponseObjectSchemaNoPaging: CollectionResponseObjectSchemaNoPagingSchema,
    ObjectSchema: ObjectSchemaSchema,
    ObjectSchemaBatchReadRequest: ObjectSchemaBatchReadRequestSchema,
    ObjectSchemaEgg: ObjectSchemaEggSchema,
    ObjectTypeDefinition: ObjectTypeDefinitionSchema,
    ObjectTypeDefinitionLabels: ObjectTypeDefinitionLabelsSchema,
    ObjectTypeDefinitionPatch: ObjectTypeDefinitionPatchSchema,
    ObjectTypePropertyCreate: ObjectTypePropertyCreateSchema,
    Option: OptionSchema,
    OptionInput: OptionInputSchema,
    Property: PropertySchema,
    PropertyModificationMetadata: PropertyModificationMetadataSchema,
  })
  .get('/crm-object-schemas/2026-09/schemas', ({ query }) => { throw new Error('Not implemented') }, {
    query: CrmObjectSchemasModel.getCrmObjectSchemas202609SchemasGetAllQuery,
    response: { 200: 'CollectionResponseObjectSchemaNoPaging', default: t.Void() },
    detail: {
      tags: ['Basic'],
      summary: 'Retrieve all custom object schemas.',
      description:
        'Retrieve all custom object schemas, with options to include property definitions, association definitions, and audit metadata.',
      operationId: 'get-/crm-object-schemas/2026-09/schemas_getAll',
      security: [
        { oauth2: ['crm.schemas.custom.read'] },
        { oauth2: ['crm.objects.custom.sensitive.read.v2'] },
        { oauth2: ['crm.objects.custom.highly_sensitive.read.v2'] },
        { oauth2: ['crm.objects.custom.read'] },
      ],
    },
  })
  .post('/crm-object-schemas/2026-09/schemas', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ObjectSchemaEgg',
    response: { 201: 'ObjectSchema', default: t.Void() },
    detail: {
      tags: ['Basic'],
      summary: 'Create a new custom object schema.',
      description: 'Create a new custom object schema by defining its properties and associations.',
      operationId: 'post-/crm-object-schemas/2026-09/schemas_create',
      security: [{ oauth2: ['crm.schemas.custom.write'] }],
    },
  })
  .post('/crm-object-schemas/2026-09/schemas/batch/read', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ObjectSchemaBatchReadRequest',
    response: { 200: 'CollectionResponseObjectSchemaNoPaging', default: t.Void() },
    detail: {
      tags: ['Batch'],
      summary: 'Retrieve multiple custom object schemas in a batch request.',
      description:
        'Retrieve details of multiple custom object schemas by providing a batch request with specified inputs. This operation allows you to fetch schema information, including properties and associations, for multiple custom objects in a single API call.',
      operationId:
        'post-/crm-object-schemas/2026-09/schemas/batch/read_/crm-object-schemas/v3/schemas/batch/read',
      security: [
        { oauth2: ['crm.schemas.custom.read'] },
        { oauth2: ['crm.objects.custom.sensitive.read.v2'] },
        { oauth2: ['crm.objects.custom.highly_sensitive.read.v2'] },
        { oauth2: ['crm.objects.custom.read'] },
        { oauth2: ['oauth'] },
      ],
    },
  })
  .get('/crm-object-schemas/2026-09/schemas/:objectType', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CrmObjectSchemasModel.getCrmObjectSchemas202609SchemasObjectTypeGetByIdParams,
    query: CrmObjectSchemasModel.getCrmObjectSchemas202609SchemasObjectTypeGetByIdQuery,
    response: { 200: 'ObjectSchema', default: t.Void() },
    detail: {
      tags: ['Basic'],
      summary: 'Retrieve the schema of a specified custom object.',
      description:
        'Retrieve details of a custom object schema, including its properties and associations, using the object type ID or fully qualified name.',
      operationId: 'get-/crm-object-schemas/2026-09/schemas/{objectType}_getById',
      security: [
        { oauth2: ['crm.schemas.custom.read'] },
        { oauth2: ['crm.objects.custom.sensitive.read.v2'] },
        { oauth2: ['crm.objects.custom.highly_sensitive.read.v2'] },
        { oauth2: ['crm.objects.custom.read'] },
        { oauth2: ['oauth'] },
      ],
    },
  })
  .delete('/crm-object-schemas/2026-09/schemas/:objectType', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CrmObjectSchemasModel.deleteCrmObjectSchemas202609SchemasObjectTypeArchiveParams,
    query: CrmObjectSchemasModel.deleteCrmObjectSchemas202609SchemasObjectTypeArchiveQuery,
    response: { 204: t.Void(), default: t.Void() },
    detail: {
      tags: ['Basic'],
      summary: 'Delete the schema of a specified custom object.',
      description:
        'Remove a custom object schema from the account using its object type ID or fully qualified name.',
      operationId: 'delete-/crm-object-schemas/2026-09/schemas/{objectType}_archive',
      security: [{ oauth2: ['crm.schemas.custom.write'] }],
    },
  })
  .patch('/crm-object-schemas/2026-09/schemas/:objectType', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: CrmObjectSchemasModel.patchCrmObjectSchemas202609SchemasObjectTypeUpdateParams,
    body: 'ObjectTypeDefinitionPatch',
    response: { 200: 'ObjectTypeDefinition', default: t.Void() },
    detail: {
      tags: ['Basic'],
      summary: 'Update the schema of a specified custom object.',
      description:
        'Update attributes of a custom object schema, such as properties and labels, using the object type ID or fully qualified name.',
      operationId: 'patch-/crm-object-schemas/2026-09/schemas/{objectType}_update',
      security: [{ oauth2: ['crm.schemas.custom.write'] }],
    },
  })
  .post('/crm-object-schemas/2026-09/schemas/:objectType/associations', ({ params, body }) => { throw new Error('Not implemented') }, {
    params:
      CrmObjectSchemasModel.postCrmObjectSchemas202609SchemasObjectTypeAssociationsCreateAssociationParams,
    body: 'AssociationDefinitionEgg',
    response: { 201: 'AssociationDefinition', default: t.Void() },
    detail: {
      tags: ['Advanced'],
      summary: 'Create an association for a specified object type.',
      description:
        'Create a new association between the specified object type and another object type. This operation requires the definition of the association attributes, such as the primary and target object type IDs.',
      operationId:
        'post-/crm-object-schemas/2026-09/schemas/{objectType}/associations_createAssociation',
      security: [{ oauth2: ['crm.schemas.custom.write'] }],
    },
  })
  .delete(
    '/crm-object-schemas/2026-09/schemas/:objectType/associations/:associationIdentifier',
    ({ params }) => { throw new Error('Not implemented') },
    {
      params:
        CrmObjectSchemasModel.deleteCrmObjectSchemas202609SchemasObjectTypeAssociationsAssociationIdentifierArchiveAssociationParams,
      response: { 204: t.Void(), default: t.Void() },
      detail: {
        tags: ['Basic'],
        summary: 'Delete an existing association for a specified object type.',
        description:
          'Remove an association between two object types identified by the association identifier and object type. This operation is irreversible and will permanently delete the specified association.',
        operationId:
          'delete-/crm-object-schemas/2026-09/schemas/{objectType}/associations/{associationIdentifier}_archiveAssociation',
        security: [{ oauth2: ['crm.schemas.custom.write'] }],
      },
    },
  )
