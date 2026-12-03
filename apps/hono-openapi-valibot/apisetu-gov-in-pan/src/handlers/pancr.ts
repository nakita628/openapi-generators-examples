import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
          'application/xml': { schema: resolver(PANVerificationRecordSchemaSchema) },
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
    v.object({
      certificateParameters: v.optional(
        v.object({
          DOB: v.pipe(
            v.string(),
            v.description('Date of birth in DD-MM-YYYY format'),
            v.metadata({ examples: ['31-12-1980'] }),
          ),
          FullName: v.pipe(
            v.string(),
            v.description('Full name'),
            v.metadata({ examples: ['Sunil Kumar'] }),
          ),
          GENDER: v.pipe(
            v.string(),
            v.description('Gender - M for male, F for female and O for other'),
            v.metadata({ examples: ['M'] }),
          ),
          PANFullName: v.pipe(
            v.string(),
            v.description('Name as in PAN Card'),
            v.metadata({ examples: ['RAMESHWAR KUMAR SINGH'] }),
          ),
          UID: v.pipe(
            v.string(),
            v.description('Aadhaar number'),
            v.metadata({ examples: ['123412341234'] }),
          ),
          panno: v.pipe(
            v.string(),
            v.description('PAN No.'),
            v.metadata({ examples: ['ABCD123EF'] }),
          ),
        }),
      ),
      consentArtifact: v.optional(ConsentArtifactSchemaSchema),
      format: v.pipe(
        v.picklist(['xml', 'pdf']),
        v.description('The format of the certificate in response.'),
      ),
      txnId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description(
          'A unique transaction id for this request in UUID format. It is used for tracking the request.',
        ),
        v.metadata({ examples: ['f7f1469c-29b0-4325-9dfc-c567200a70f7'] }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
