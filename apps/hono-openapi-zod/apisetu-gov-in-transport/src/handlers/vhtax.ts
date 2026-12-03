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

export const vhtaxHandler = new Hono().post(
  '/vhtax/certificate',
  describeRoute({
    description: 'API to verify Vehicle Tax Receipt.',
    operationId: 'vhtax',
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
    summary: 'Vehicle Tax Receipt',
    tags: ['APIs'],
  }),
  validator(
    'json',
    z.object({
      certificateParameters: z
        .object({
          FullName: z.string().meta({ description: 'Full name', examples: ['Sunil Kumar'] }),
          UID: z.string().meta({ description: 'Aadhaar number', examples: ['123412341234'] }),
          chasis_no: z
            .string()
            .meta({
              description: 'Chassis No',
              examples: ['MBLKC12EFBGJ08420. As per your Vehicle Registration Certificate.'],
            }),
          reg_no: z
            .string()
            .meta({
              description: 'Vehicle Registration No',
              examples: ['DL01AA0101 As per your Vehicle Registration Certificate'],
            }),
          swd_name: z
            .string()
            .meta({
              description: 'Son / Wife / Daughter of',
              examples: ['Person Name. As per your Vehicle Registration Certificate'],
            }),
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
