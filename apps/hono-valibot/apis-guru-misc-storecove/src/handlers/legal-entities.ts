import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/legal_entities/:id',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/legal_entities/:id',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('json', LegalEntityUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/legal_entities/:legal_entity_id/additional_tax_identifiers',
    sValidator(
      'param',
      v.object({
        legal_entity_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('json', AdditionalTaxIdentifierCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/legal_entities/:legal_entity_id/additional_tax_identifiers/:id',
    sValidator(
      'param',
      v.object({
        legal_entity_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/legal_entities/:legal_entity_id/additional_tax_identifiers/:id',
    sValidator(
      'param',
      v.object({
        legal_entity_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/legal_entities/:legal_entity_id/additional_tax_identifiers/:id',
    sValidator(
      'param',
      v.object({
        legal_entity_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('json', AdditionalTaxIdentifierUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/legal_entities/:legal_entity_id/administrations',
    sValidator(
      'param',
      v.object({
        legal_entity_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('json', AdministrationCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/legal_entities/:legal_entity_id/administrations/:id',
    sValidator(
      'param',
      v.object({
        legal_entity_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/legal_entities/:legal_entity_id/administrations/:id',
    sValidator(
      'param',
      v.object({
        legal_entity_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/legal_entities/:legal_entity_id/administrations/:id',
    sValidator(
      'param',
      v.object({
        legal_entity_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('json', AdministrationUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/legal_entities/:legal_entity_id/peppol_identifiers',
    sValidator(
      'param',
      v.object({
        legal_entity_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('json', PeppolIdentifierCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/legal_entities/:legal_entity_id/peppol_identifiers/:superscheme/:scheme/:identifier',
    sValidator(
      'param',
      v.object({
        legal_entity_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        superscheme: v.string(),
        scheme: v.string(),
        identifier: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/legal_entities/:legal_entity_id/received_documents',
    sValidator(
      'param',
      v.object({
        legal_entity_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator('json', ReceivedDocumentCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
