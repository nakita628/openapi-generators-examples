import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { DisbursementInfoUpdateSchema, GrantInfoSchema } from '../components'

export const grantsHandler = new Hono()
  .get(
    '/grants',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ counterpartyAccountHolderId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/grants', sValidator('json', Schema.toStandardSchemaV1(GrantInfoSchema)), (c) => { throw new Error('Not implemented') })
  .get(
    '/grants/:grantId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ grantId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/grants/:grantId/disbursements',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ grantId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/grants/:grantId/disbursements/:disbursementId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ grantId: Schema.String, disbursementId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/grants/:grantId/disbursements/:disbursementId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          grantId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          disbursementId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(DisbursementInfoUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
