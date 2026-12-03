import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AssociationDefinitionSchema,
  CollectionResponseObjectSchemaNoPagingSchema,
  ObjectSchemaBatchReadRequestSchema,
  ObjectSchemaEggSchema,
  ObjectSchemaSchema,
  ObjectTypeDefinitionLabelsSchema,
  ObjectTypeDefinitionSchema,
} from '../components'

const t = initTRPC.create()

export const crmObjectSchemasRouter = t.router({
  getCrmObjectSchemas202609Schemas: t.procedure
    .input(
      type({
        'archived?': 'boolean',
        'includeAssociationDefinitions?': 'boolean',
        'includeAuditMetadata?': 'boolean',
        'includePropertyDefinitions?': 'boolean',
      }),
    )
    .output(CollectionResponseObjectSchemaNoPagingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCrmObjectSchemas202609Schemas: t.procedure
    .input(ObjectSchemaEggSchema)
    .output(ObjectSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCrmObjectSchemas202609SchemasBatchRead: t.procedure
    .input(ObjectSchemaBatchReadRequestSchema)
    .output(CollectionResponseObjectSchemaNoPagingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrmObjectSchemas202609SchemasObjectType: t.procedure
    .input(
      type({
        objectType: 'string',
        'includeAssociationDefinitions?': 'boolean',
        'includeAuditMetadata?': 'boolean',
        'includePropertyDefinitions?': 'boolean',
      }),
    )
    .output(ObjectSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCrmObjectSchemas202609SchemasObjectType: t.procedure
    .input(type({ objectType: 'string', 'archived?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCrmObjectSchemas202609SchemasObjectType: t.procedure
    .input(
      type({
        objectType: 'string',
        'allowsSensitiveProperties?': type('boolean').describe(
          'Determines if the object type can include properties that are marked as sensitive.',
        ),
        clearDescription: type('boolean').describe(
          'Indicates whether the description of the object type should be cleared.',
        ),
        'description?': type('string').describe('A brief explanation of the object type.'),
        'labels?': ObjectTypeDefinitionLabelsSchema,
        'primaryDisplayProperty?': type('string').describe(
          'The name of the primary property for this object. This will be displayed as primary on the HubSpot record page for this object type.',
        ),
        'requiredProperties?': type('string[]').describe(
          'The names of properties that should be **required** when creating an object of this type.',
        ),
        'restorable?': type('boolean').describe(
          'Specifies if the object type can be restored after being deleted.',
        ),
        'searchableProperties?': type('string[]').describe(
          "Names of properties that will be indexed for this object type in by HubSpot's product search.",
        ),
        'secondaryDisplayProperties?': type('string[]').describe(
          'The names of secondary properties for this object. These will be displayed as secondary on the HubSpot record page for this object type.',
        ),
      }),
    )
    .output(ObjectTypeDefinitionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCrmObjectSchemas202609SchemasObjectTypeAssociations: t.procedure
    .input(
      type({
        objectType: 'string',
        fromObjectTypeId: type('string').describe('ID of the primary object type to link from.'),
        'name?': type('string').describe('A unique name for this association.'),
        toObjectTypeId: type('string').describe('ID of the target object type ID to link to.'),
      }),
    )
    .output(AssociationDefinitionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCrmObjectSchemas202609SchemasObjectTypeAssociationsAssociationIdentifier: t.procedure
    .input(type({ associationIdentifier: 'string', objectType: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
