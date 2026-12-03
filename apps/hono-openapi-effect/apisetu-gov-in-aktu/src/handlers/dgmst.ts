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

export const dgmstHandler = new Hono().post(
  '/dgmst/certificate',
  describeRoute({
    description: 'API to verify Degree/ Diploma Marksheet.',
    operationId: 'dgmst',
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
    summary: 'Degree/ Diploma Marksheet',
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
            EnrollmentNo: Schema.String.annotate({
              description: 'Enrollment No',
              jsonSchemaExamples: ['123456789012'],
            }),
            FullName: Schema.String.annotate({
              description: 'Full name',
              jsonSchemaExamples: ['Sunil Kumar'],
            }),
            RollNo: Schema.String.annotate({
              description: 'Roll No',
              jsonSchemaExamples: ['1234567890'],
            }),
            UID: Schema.String.annotate({
              description: 'Aadhaar number',
              jsonSchemaExamples: ['123412341234'],
            }),
            Year: Schema.String.annotate({
              description: 'Year',
              jsonSchemaExamples: ['1,2,3,4,5'],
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
