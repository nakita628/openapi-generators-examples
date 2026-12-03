import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  HsmClientCertificateNotFoundFaultSchema,
  InvalidHsmClientCertificateStateFaultSchema,
} from '../components'

export const actionDeleteHsmClientCertificateHandler = new Hono()
  .get(
    '/#Action=DeleteHsmClientCertificate',
    describeRoute({
      operationId: 'GET_DeleteHsmClientCertificate',
      description: 'Deletes the specified HSM client certificate.',
      responses: {
        '200': { description: 'Success' },
        '480': {
          description: 'InvalidHsmClientCertificateStateFault',
          content: {
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(InvalidHsmClientCertificateStateFaultSchema),
              ),
            },
          },
        },
        '481': {
          description: 'HsmClientCertificateNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(HsmClientCertificateNotFoundFaultSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          HsmClientCertificateIdentifier: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 2147483647, {
              expected: 'a string of at most 2147483647 characters',
            }),
          ),
          Action: Schema.Literal('DeleteHsmClientCertificate'),
          Version: Schema.Literal('2012-12-01'),
        }),
      ),
    ),
    validator(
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=DeleteHsmClientCertificate',
    describeRoute({
      operationId: 'POST_DeleteHsmClientCertificate',
      description: 'Deletes the specified HSM client certificate.',
      responses: {
        '200': { description: 'Success' },
        '480': {
          description: 'InvalidHsmClientCertificateStateFault',
          content: {
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(InvalidHsmClientCertificateStateFaultSchema),
              ),
            },
          },
        },
        '481': {
          description: 'HsmClientCertificateNotFoundFault',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(HsmClientCertificateNotFoundFaultSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('DeleteHsmClientCertificate'),
          Version: Schema.Literal('2012-12-01'),
        }),
      ),
    ),
    validator(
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
    (c) => { throw new Error('Not implemented') },
  )
