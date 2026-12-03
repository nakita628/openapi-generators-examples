import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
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
  .post(
    '/legal_entities',
    sValidator('json', Schema.toStandardSchemaV1(LegalEntityCreateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/legal_entities/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/legal_entities/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/legal_entities/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(LegalEntityUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/legal_entities/:legal_entity_id/additional_tax_identifiers',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          legal_entity_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(AdditionalTaxIdentifierCreateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/legal_entities/:legal_entity_id/additional_tax_identifiers/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          legal_entity_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/legal_entities/:legal_entity_id/additional_tax_identifiers/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          legal_entity_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/legal_entities/:legal_entity_id/additional_tax_identifiers/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          legal_entity_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(AdditionalTaxIdentifierUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/legal_entities/:legal_entity_id/administrations',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          legal_entity_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(AdministrationCreateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/legal_entities/:legal_entity_id/administrations/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          legal_entity_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/legal_entities/:legal_entity_id/administrations/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          legal_entity_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/legal_entities/:legal_entity_id/administrations/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          legal_entity_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(AdministrationUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/legal_entities/:legal_entity_id/peppol_identifiers',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          legal_entity_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PeppolIdentifierCreateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/legal_entities/:legal_entity_id/peppol_identifiers/:superscheme/:scheme/:identifier',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          legal_entity_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          superscheme: Schema.String,
          scheme: Schema.String,
          identifier: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/legal_entities/:legal_entity_id/received_documents',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          legal_entity_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ReceivedDocumentCreateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
