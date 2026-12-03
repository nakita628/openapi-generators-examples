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

export const hsmgrHandler = new Hono().post(
  '/hsmgr/certificate',
  describeRoute({
    description: 'API to verify Class XII Migration Certificate.',
    operationId: 'hsmgr',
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
    summary: 'Class XII Migration Certificate',
    tags: ['APIs'],
  }),
  validator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        certificateParameters: Schema.optionalKey(
          Schema.Struct({
            CUID: Schema.String.annotate({
              description: 'Candidate ID',
              jsonSchemaExamples: ['6374638'],
            }),
            DOB: Schema.String.annotate({
              description: 'Date of birth in DD-MM-YYYY format',
              jsonSchemaExamples: ['31-12-1980'],
            }),
            FullName: Schema.String.annotate({
              description: 'Full name',
              jsonSchemaExamples: ['Sunil Kumar'],
            }),
            IDXN: Schema.String.annotate({
              description: 'Index Number',
              jsonSchemaExamples: ['1234567/001'],
            }),
            UID: Schema.String.annotate({
              description: 'Aadhaar number',
              jsonSchemaExamples: ['123412341234'],
            }),
            YOE: Schema.String.annotate({
              description: 'Year Of Examination -YYYY',
              jsonSchemaExamples: ['2016'],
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
