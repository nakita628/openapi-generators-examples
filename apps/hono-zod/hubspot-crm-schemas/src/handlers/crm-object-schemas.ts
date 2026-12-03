import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  AssociationDefinitionEggSchema,
  ObjectSchemaBatchReadRequestSchema,
  ObjectSchemaEggSchema,
  ObjectTypeDefinitionPatchSchema,
} from '../components'

export const crmObjectSchemasHandler = new Hono()
  .get(
    '/crm-object-schemas/2026-09/schemas',
    sValidator(
      'query',
      z.object({
        archived: z
          .stringbool()
          .default(false)
          .meta({ examples: [null] })
          .exactOptional(),
        includeAssociationDefinitions: z
          .stringbool()
          .default(true)
          .meta({ examples: [null] })
          .exactOptional(),
        includeAuditMetadata: z
          .stringbool()
          .default(true)
          .meta({ examples: [null] })
          .exactOptional(),
        includePropertyDefinitions: z
          .stringbool()
          .default(true)
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/crm-object-schemas/2026-09/schemas', sValidator('json', ObjectSchemaEggSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/crm-object-schemas/2026-09/schemas/batch/read',
    sValidator('json', ObjectSchemaBatchReadRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/crm-object-schemas/2026-09/schemas/:objectType',
    sValidator('param', z.object({ objectType: z.string().meta({ examples: [null] }) })),
    sValidator(
      'query',
      z.object({
        includeAssociationDefinitions: z
          .stringbool()
          .default(true)
          .meta({ examples: [null] })
          .exactOptional(),
        includeAuditMetadata: z
          .stringbool()
          .default(true)
          .meta({ examples: [null] })
          .exactOptional(),
        includePropertyDefinitions: z
          .stringbool()
          .default(true)
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/crm-object-schemas/2026-09/schemas/:objectType',
    sValidator('param', z.object({ objectType: z.string().meta({ examples: [null] }) })),
    sValidator(
      'query',
      z.object({
        archived: z
          .stringbool()
          .default(false)
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/crm-object-schemas/2026-09/schemas/:objectType',
    sValidator('param', z.object({ objectType: z.string().meta({ examples: [null] }) })),
    sValidator('json', ObjectTypeDefinitionPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/crm-object-schemas/2026-09/schemas/:objectType/associations',
    sValidator('param', z.object({ objectType: z.string().meta({ examples: [null] }) })),
    sValidator('json', AssociationDefinitionEggSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/crm-object-schemas/2026-09/schemas/:objectType/associations/:associationIdentifier',
    sValidator(
      'param',
      z.object({
        associationIdentifier: z.string().meta({ examples: [null] }),
        objectType: z.string().meta({ examples: [null] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
