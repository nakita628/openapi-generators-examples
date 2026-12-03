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

export const rmcerHandler = new Hono().post(
  '/rmcer/certificate',
  describeRoute({
    description: 'API to verify Marriage Certificate.',
    operationId: 'rmcer',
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
    summary: 'Marriage Certificate',
    tags: ['APIs'],
  }),
  validator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        certificateParameters: Schema.optionalKey(
          Schema.Struct({
            FullName: Schema.String.annotate({
              description: 'Full name',
              jsonSchemaExamples: ['Sunil Kumar'],
            }),
            regno: Schema.String.annotate({
              description: 'Regitration No',
              jsonSchemaExamples: ['1'],
            }),
            sro_id: Schema.String.annotate({
              description: 'SRO Name',
              jsonSchemaExamples: [
                'Barhi,Bokaro,Bundu,Chaibasa,Chakradharpur,Chandil,Chatra,Deoghar,Dhanbad,Dumka,Dumri,Garhwa,Ghatshil',
              ],
            }),
            yr: Schema.String.annotate({ description: 'Year', jsonSchemaExamples: ['20XX'] }),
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
