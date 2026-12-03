import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  AdditionalTaxIdentifierCreateSchema,
  AdditionalTaxIdentifierUpdateSchema,
  AdministrationCreateSchema,
  AdministrationUpdateSchema,
  LegalEntityCreateSchema,
  LegalEntityUpdateSchema,
  PeppolIdentifierCreateSchema,
  ReceivedDocumentCreateSchema,
} from '../components'

export const legalEntitiesHandler = new Hono()
  .post('/legal_entities', sValidator('json', LegalEntityCreateSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/legal_entities/:id',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/legal_entities/:id',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/legal_entities/:id',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('json', LegalEntityUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/legal_entities/:legal_entity_id/additional_tax_identifiers',
    sValidator('param', z.object({ legal_entity_id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('json', AdditionalTaxIdentifierCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/legal_entities/:legal_entity_id/additional_tax_identifiers/:id',
    sValidator(
      'param',
      z.object({
        legal_entity_id: z.coerce.bigint().pipe(z.int64()),
        id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/legal_entities/:legal_entity_id/additional_tax_identifiers/:id',
    sValidator(
      'param',
      z.object({
        legal_entity_id: z.coerce.bigint().pipe(z.int64()),
        id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/legal_entities/:legal_entity_id/additional_tax_identifiers/:id',
    sValidator(
      'param',
      z.object({
        legal_entity_id: z.coerce.bigint().pipe(z.int64()),
        id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    sValidator('json', AdditionalTaxIdentifierUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/legal_entities/:legal_entity_id/administrations',
    sValidator('param', z.object({ legal_entity_id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('json', AdministrationCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/legal_entities/:legal_entity_id/administrations/:id',
    sValidator(
      'param',
      z.object({
        legal_entity_id: z.coerce.bigint().pipe(z.int64()),
        id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/legal_entities/:legal_entity_id/administrations/:id',
    sValidator(
      'param',
      z.object({
        legal_entity_id: z.coerce.bigint().pipe(z.int64()),
        id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/legal_entities/:legal_entity_id/administrations/:id',
    sValidator(
      'param',
      z.object({
        legal_entity_id: z.coerce.bigint().pipe(z.int64()),
        id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    sValidator('json', AdministrationUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/legal_entities/:legal_entity_id/peppol_identifiers',
    sValidator('param', z.object({ legal_entity_id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('json', PeppolIdentifierCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/legal_entities/:legal_entity_id/peppol_identifiers/:superscheme/:scheme/:identifier',
    sValidator(
      'param',
      z.object({
        legal_entity_id: z.coerce.bigint().pipe(z.int64()),
        superscheme: z.string(),
        scheme: z.string(),
        identifier: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/legal_entities/:legal_entity_id/received_documents',
    sValidator('param', z.object({ legal_entity_id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator('json', ReceivedDocumentCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
