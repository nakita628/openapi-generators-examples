import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  ConsentArtifactSchemaSchema,
  _400ErrorResponse,
  _401ErrorResponse,
  _404ErrorResponse,
  _500ErrorResponse,
  _502ErrorResponse,
  _503ErrorResponse,
  _504ErrorResponse,
} from '../components'

export const twipcHandler = new Hono().post(
  '/twipc/certificate',
  describeRoute({
    description: 'API to verify Insurance Policy - Two Wheeler.',
    operationId: 'twipc',
    responses: {
      '200': {
        content: {
          'application/pdf': {
            example: 'Response body contains contents of the certificate in PDF format.',
          },
        },
        description:
          'The certificate data in response body in PDF, XML or JSON format as requested in format parameter.',
      },
      '400': _400ErrorResponse,
      '401': _401ErrorResponse,
      '404': _404ErrorResponse,
      '500': _500ErrorResponse,
      '502': _502ErrorResponse,
      '503': _503ErrorResponse,
      '504': _504ErrorResponse,
    },
    security: [{ apiKey: [], clientId: [] }],
    summary: 'Insurance Policy - Two Wheeler',
    tags: ['APIs'],
  }),
  validator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        certificateParameters: Schema.optionalKey(
          Schema.Struct({
            DOB: Schema.String.annotate({
              description: 'Date of birth in DD-MM-YYYY format',
              jsonSchemaExamples: ['31-12-1980'],
            }),
            FullName: Schema.String.annotate({
              description: 'Full name',
              jsonSchemaExamples: ['Sunil Kumar'],
            }),
            UDF1: Schema.String.annotate({
              description: 'Policy Number',
              jsonSchemaExamples: ['0317002620P100108515'],
            }),
            UDF2: Schema.String.annotate({
              description: 'Policy Effective Date',
              jsonSchemaExamples: ['DD-MM-YYYY'],
            }),
            UDF3: Schema.String.annotate({
              description: 'Customer ID',
              jsonSchemaExamples: ['1234234234'],
            }),
            UID: Schema.String.annotate({
              description: 'Aadhaar number',
              jsonSchemaExamples: ['123412341234'],
            }),
          }),
        ),
        consentArtifact: Schema.optionalKey(ConsentArtifactSchemaSchema),
        format: Schema.Literal('pdf').annotate({
          description: 'The format of the certificate in response.',
        }),
        txnId: Schema.String.check(Schema.isUUID()).annotate({
          description:
            'A unique transaction id for this request in UUID format. It is used for tracking the request.',
          jsonSchemaExamples: ['f7f1469c-29b0-4325-9dfc-c567200a70f7'],
        }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
