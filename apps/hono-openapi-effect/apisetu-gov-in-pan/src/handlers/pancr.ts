import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  ConsentArtifactSchemaSchema,
  PANVerificationRecordSchemaSchema,
  _400ErrorResponse,
  _401ErrorResponse,
  _404ErrorResponse,
  _500ErrorResponse,
  _502ErrorResponse,
  _503ErrorResponse,
  _504ErrorResponse,
} from '../components'

export const pancrHandler = new Hono().post(
  '/pancr/certificate',
  describeRoute({
    description: 'API to verify PAN Verification Record.',
    operationId: 'pancr',
    responses: {
      '200': {
        content: {
          'application/pdf': {
            example: 'Response body contains contents of the certificate in PDF format.',
          },
          'application/xml': {
            schema: resolver(Schema.toStandardSchemaV1(PANVerificationRecordSchemaSchema)),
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
    summary: 'PAN Verification Record',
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
            GENDER: Schema.String.annotate({
              description: 'Gender - M for male, F for female and O for other',
              jsonSchemaExamples: ['M'],
            }),
            PANFullName: Schema.String.annotate({
              description: 'Name as in PAN Card',
              jsonSchemaExamples: ['RAMESHWAR KUMAR SINGH'],
            }),
            UID: Schema.String.annotate({
              description: 'Aadhaar number',
              jsonSchemaExamples: ['123412341234'],
            }),
            panno: Schema.String.annotate({
              description: 'PAN No.',
              jsonSchemaExamples: ['ABCD123EF'],
            }),
          }),
        ),
        consentArtifact: Schema.optionalKey(ConsentArtifactSchemaSchema),
        format: Schema.Literals(['xml', 'pdf']).annotate({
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
