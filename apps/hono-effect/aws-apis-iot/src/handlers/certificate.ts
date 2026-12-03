import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'

export const certificateHandler = new Hono()
  .post(
    '/certificate/register',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          setAsActive: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-amz-content-sha256': Schema.optionalKey(Schema.String),
          'x-amz-date': Schema.optionalKey(Schema.String),
          'x-amz-algorithm': Schema.optionalKey(Schema.String),
          'x-amz-credential': Schema.optionalKey(Schema.String),
          'x-amz-security-token': Schema.optionalKey(Schema.String),
          'x-amz-signature': Schema.optionalKey(Schema.String),
          'x-amz-signedheaders': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          certificatePem: Schema.String.check(
            Schema.isPattern(/[\s\S]*/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 65536, {
              expected: 'a string of at most 65536 characters',
            }),
          ).annotate({ description: 'The PEM of a certificate.' }),
          caCertificatePem: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[\s\S]*/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 65536, {
                expected: 'a string of at most 65536 characters',
              }),
            ).annotate({ description: 'The PEM of a certificate.' }),
          ),
          status: Schema.optionalKey(
            Schema.Literals([
              'ACTIVE',
              'INACTIVE',
              'REVOKED',
              'PENDING_TRANSFER',
              'REGISTER_INACTIVE',
              'PENDING_ACTIVATION',
            ]).annotate({
              description:
                'The status of the register certificate request. Valid values that you can use include <code>ACTIVE</code>, <code>INACTIVE</code>, and <code>REVOKED</code>.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/certificate/register-no-ca',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-amz-content-sha256': Schema.optionalKey(Schema.String),
          'x-amz-date': Schema.optionalKey(Schema.String),
          'x-amz-algorithm': Schema.optionalKey(Schema.String),
          'x-amz-credential': Schema.optionalKey(Schema.String),
          'x-amz-security-token': Schema.optionalKey(Schema.String),
          'x-amz-signature': Schema.optionalKey(Schema.String),
          'x-amz-signedheaders': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          certificatePem: Schema.String.check(
            Schema.isPattern(/[\s\S]*/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 65536, {
              expected: 'a string of at most 65536 characters',
            }),
          ).annotate({ description: 'The PEM of a certificate.' }),
          status: Schema.optionalKey(
            Schema.Literals([
              'ACTIVE',
              'INACTIVE',
              'REVOKED',
              'PENDING_TRANSFER',
              'REGISTER_INACTIVE',
              'PENDING_ACTIVATION',
            ]).annotate({ description: 'The status of the register certificate request.' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
