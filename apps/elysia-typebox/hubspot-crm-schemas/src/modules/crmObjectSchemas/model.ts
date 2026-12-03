import { t, type UnwrapSchema } from 'elysia'

export const CrmObjectSchemasModel = {
  getCrmObjectSchemas202609SchemasGetAllQuery: t.Object({
    archived: t.Optional(t.Boolean({ example: null, default: false })),
    includeAssociationDefinitions: t.Optional(t.Boolean({ example: null, default: true })),
    includeAuditMetadata: t.Optional(t.Boolean({ example: null, default: true })),
    includePropertyDefinitions: t.Optional(t.Boolean({ example: null, default: true })),
  }),
  getCrmObjectSchemas202609SchemasObjectTypeGetByIdParams: t.Object({
    objectType: t.String({ example: null }),
  }),
  getCrmObjectSchemas202609SchemasObjectTypeGetByIdQuery: t.Object({
    includeAssociationDefinitions: t.Optional(t.Boolean({ example: null, default: true })),
    includeAuditMetadata: t.Optional(t.Boolean({ example: null, default: true })),
    includePropertyDefinitions: t.Optional(t.Boolean({ example: null, default: true })),
  }),
  deleteCrmObjectSchemas202609SchemasObjectTypeArchiveParams: t.Object({
    objectType: t.String({ example: null }),
  }),
  deleteCrmObjectSchemas202609SchemasObjectTypeArchiveQuery: t.Object({
    archived: t.Optional(t.Boolean({ example: null, default: false })),
  }),
  patchCrmObjectSchemas202609SchemasObjectTypeUpdateParams: t.Object({
    objectType: t.String({ example: null }),
  }),
  postCrmObjectSchemas202609SchemasObjectTypeAssociationsCreateAssociationParams: t.Object({
    objectType: t.String({ example: null }),
  }),
  deleteCrmObjectSchemas202609SchemasObjectTypeAssociationsAssociationIdentifierArchiveAssociationParams:
    t.Object({
      associationIdentifier: t.String({ example: null }),
      objectType: t.String({ example: null }),
    }),
} as const

export type CrmObjectSchemasModel = {
  [k in keyof typeof CrmObjectSchemasModel]: UnwrapSchema<(typeof CrmObjectSchemasModel)[k]>
}
