import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'
import {
  CreateDomainRequestSchema,
  UpdateDomainOptionsSchema,
  EnableForgeRequestSchema,
  VerifyDomainOptionsSchema,
  CreateDomainClaimRequestSchema,
} from '../components'

export const domainsHandler = new Hono()
  .get(
    '/domains',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(100),
              ),
          ),
          after: Schema.optionalKey(Schema.String),
          before: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/domains',
    sValidator('json', Schema.toStandardSchemaV1(CreateDomainRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/domains/:domain_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ domain_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/domains/:domain_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ domain_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/domains/:domain_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ domain_id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(UpdateDomainOptionsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/domains/:domain_id/verify',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ domain_id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(VerifyDomainOptionsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/domains/:domain_id/forge',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ domain_id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(EnableForgeRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/domains/claim',
    sValidator('json', Schema.toStandardSchemaV1(CreateDomainClaimRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/domains/:domain_id/claim',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ domain_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/domains/:domain_id/claim/verify',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ domain_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
