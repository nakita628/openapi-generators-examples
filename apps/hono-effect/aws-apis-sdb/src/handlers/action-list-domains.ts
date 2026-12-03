import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'

export const actionListDomainsHandler = new Hono()
  .get(
    '/#Action=ListDomains',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          AWSAccessKeyId: Schema.String,
          Action: Schema.Literal('ListDomains'),
          SignatureMethod: Schema.String,
          SignatureVersion: Schema.String,
          Timestamp: Schema.String,
          Version: Schema.Literal('2009-04-15'),
          Signature: Schema.String,
          MaxNumberOfDomains: Schema.optionalKey(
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
              .check(Schema.isInt()),
          ),
          NextToken: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=ListDomains',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          AWSAccessKeyId: Schema.String,
          Action: Schema.Literal('ListDomains'),
          SignatureMethod: Schema.String,
          SignatureVersion: Schema.String,
          Timestamp: Schema.String,
          Version: Schema.Literal('2009-04-15'),
          Signature: Schema.String,
          MaxNumberOfDomains: Schema.optionalKey(Schema.String),
          NextToken: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
