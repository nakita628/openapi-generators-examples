import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'
import { DnsRecordSchema } from '../components'

export const dnsHandler = new Hono()
  .get(
    '/dns/:domainName/records',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ domainName: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          domain_name: Schema.String.annotate({ description: 'The domain name.' }),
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
          type: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Filters records matching the type. Most other filters only apply when this filter is specified.',
            }),
          ),
          record_name: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Filters records matching the record name. This filter only applies to lookups of A, CNAME, TXT, CAA, ALIAS and TLSA records.',
            }),
          ),
          service: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Filters records for the service. This filter only applies to lookups of SRV records.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dns/:domainName/records',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ domainName: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ domain_name: Schema.String.annotate({ description: 'The domain name.' }) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(DnsRecordSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dns/:domainName/records/:recordId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ domainName: Schema.String, recordId: Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          domain_name: Schema.String.annotate({ description: 'The domain name.' }),
          record_id: Schema.String.annotate({ description: 'The id of the record.' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dns/:domainName/records/:recordId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ domainName: Schema.String, recordId: Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          domain_name: Schema.String.annotate({ description: 'The domain name.' }),
          record_id: Schema.String.annotate({ description: 'The id of the record.' }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(DnsRecordSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dns/:domainName/records/:recordId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ domainName: Schema.String, recordId: Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          domain_name: Schema.String.annotate({ description: 'The domain name.' }),
          record_id: Schema.String.annotate({ description: 'The id of the record.' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
