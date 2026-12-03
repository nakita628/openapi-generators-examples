import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      certificateParameters: z
        .object({
          DOB: z
            .string()
            .meta({ description: 'Date of birth in DD-MM-YYYY format', examples: ['31-12-1980'] }),
          EnrollmentNo: z
            .string()
            .meta({ description: 'Enrollment No', examples: ['123456789012'] }),
          FullName: z.string().meta({ description: 'Full name', examples: ['Sunil Kumar'] }),
          RollNo: z.string().meta({ description: 'Roll No', examples: ['1234567890'] }),
          UID: z.string().meta({ description: 'Aadhaar number', examples: ['123412341234'] }),
          Year: z.string().meta({ description: 'Year', examples: ['1,2,3,4,5'] }),
        })
        .exactOptional(),
      consentArtifact: ConsentArtifactSchemaSchema.exactOptional(),
      format: z.literal('pdf').meta({ description: 'The format of the certificate in response.' }),
      txnId: z
        .uuid()
        .meta({
          description:
            'A unique transaction id for this request in UUID format. It is used for tracking the request.',
          examples: ['f7f1469c-29b0-4325-9dfc-c567200a70f7'],
        }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
