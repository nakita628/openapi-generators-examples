import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'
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
          UDF1: v.pipe(
            v.string(),
            v.description('Policy Number'),
            v.metadata({ examples: ['0317002620P100108515'] }),
          ),
          UDF2: v.pipe(
            v.string(),
            v.description('Policy Effective Date'),
            v.metadata({ examples: ['DD-MM-YYYY'] }),
          ),
          UDF3: v.pipe(
            v.string(),
            v.description('Customer ID'),
            v.metadata({ examples: ['1234234234'] }),
          ),
          UID: v.pipe(
            v.string(),
            v.description('Aadhaar number'),
            v.metadata({ examples: ['123412341234'] }),
          ),
        }),
      ),
      consentArtifact: v.optional(ConsentArtifactSchemaSchema),
      format: v.pipe(v.literal('pdf'), v.description('The format of the certificate in response.')),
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
