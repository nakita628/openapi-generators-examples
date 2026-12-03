import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'
import {
  EditDomainWillRenewRequestSchema,
  EditNameServersSchema,
  RegisterDomainSchema,
  TransferDomainSchema,
} from '../components'

export const domainsHandler = new Hono()
  .get(
    '/domains',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          skip: Schema.optionalKey(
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
              .check(Schema.isInt32())
              .annotate({ description: 'The number of items to skip in the resultset.' }),
          ),
          take: Schema.optionalKey(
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
              .check(Schema.isInt32())
              .annotate({
                description:
                  'The number of items to return in the resultset. The returned count can be equal or less than this number.',
              }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/domains/registrations',
    sValidator('json', Schema.toStandardSchemaV1(RegisterDomainSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/domains/transfers',
    sValidator('json', Schema.toStandardSchemaV1(TransferDomainSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/domains/:domainName',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ domainName: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ domain_name: Schema.String.annotate({ description: 'The domain name' }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/domains/:domainName/nameservers',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ domainName: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ domain_name: Schema.String.annotate({ description: 'The domain name' }) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(EditNameServersSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/domains/:domainName/renew',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ domainName: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ domain_name: Schema.String.annotate({ description: 'The domain name' }) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(EditDomainWillRenewRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
