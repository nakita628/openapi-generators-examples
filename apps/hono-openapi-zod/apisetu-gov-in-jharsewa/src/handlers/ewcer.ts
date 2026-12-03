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

export const ewcerHandler = new Hono().post(
  '/ewcer/certificate',
  describeRoute({
    description: 'API to verify Economically Weaker Section Certificate.',
    operationId: 'ewcer',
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
    summary: 'Economically Weaker Section Certificate',
    tags: ['APIs'],
  }),
  validator(
    'json',
    z.object({
      certificateParameters: z
        .object({
          RefNo: z
            .string()
            .meta({
              description: 'Application Reference Number',
              examples: ['Ex. JHRC/2018/236543'],
            }),
          TokenNo: z
            .string()
            .meta({
              description: 'Certificate Token Number',
              examples: [
                'Ex. 2924637nNv839 or date of issue in dd/mm/yyyy. if tokan number is less than 8 chars',
              ],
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
