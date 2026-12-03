import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import {
  PartnerCreateDtoSchema,
  PartnerDirectionSchema,
  PartnerUpdateDtoSchema,
} from '../components'

export const partnersHandler = new Hono()
  .get(
    '/partners',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ direction: PartnerDirectionSchema })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/partners',
    sValidator('json', Schema.toStandardSchemaV1(PartnerCreateDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/partners/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.isUUID(),
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PartnerUpdateDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/partners/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.isUUID(),
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
