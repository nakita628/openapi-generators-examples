import { Hono } from 'hono'
import {
  getCrmObjectSchemas202609SchemasHandler,
  postCrmObjectSchemas202609SchemasHandler,
  postCrmObjectSchemas202609SchemasBatchReadHandler,
  getCrmObjectSchemas202609SchemasObjectTypeHandler,
  deleteCrmObjectSchemas202609SchemasObjectTypeHandler,
  patchCrmObjectSchemas202609SchemasObjectTypeHandler,
  postCrmObjectSchemas202609SchemasObjectTypeAssociationsHandler,
  deleteCrmObjectSchemas202609SchemasObjectTypeAssociationsAssociationIdentifierHandler,
} from '../routes'

export const crmObjectSchemasHandler = new Hono()
  .get(
    '/crm-object-schemas/2026-09/schemas',
    getCrmObjectSchemas202609SchemasHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm-object-schemas/2026-09/schemas',
    postCrmObjectSchemas202609SchemasHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm-object-schemas/2026-09/schemas/batch/read',
    postCrmObjectSchemas202609SchemasBatchReadHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/crm-object-schemas/2026-09/schemas/:objectType',
    getCrmObjectSchemas202609SchemasObjectTypeHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/crm-object-schemas/2026-09/schemas/:objectType',
    deleteCrmObjectSchemas202609SchemasObjectTypeHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/crm-object-schemas/2026-09/schemas/:objectType',
    patchCrmObjectSchemas202609SchemasObjectTypeHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm-object-schemas/2026-09/schemas/:objectType/associations',
    postCrmObjectSchemas202609SchemasObjectTypeAssociationsHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/crm-object-schemas/2026-09/schemas/:objectType/associations/:associationIdentifier',
    deleteCrmObjectSchemas202609SchemasObjectTypeAssociationsAssociationIdentifierHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
