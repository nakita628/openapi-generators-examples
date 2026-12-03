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

export const socerHandler = new Hono().post(
  '/socer/certificate',
  describeRoute({
    description: 'API to verify Educational/ Exam Registration Certificate.',
    operationId: 'socer',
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
    summary: 'Educational/ Exam Registration Certificate',
    tags: ['APIs'],
  }),
  validator(
    'json',
    z.object({
      certificateParameters: z
        .object({
          APPNO: z
            .string()
            .meta({ description: 'Registration Application No', examples: ['REG1307241'] }),
          Date_Of_Birth: z
            .string()
            .meta({ description: 'Date Of Birth', examples: ['11-11-1990'] }),
          ENROLNO: z
            .string()
            .meta({ description: 'Enrollment No.', examples: ['41C172C17OCT1203'] }),
          TypOfCert: z
            .string()
            .meta({
              description: 'Type Of Service',
              examples: [
                'Registration Certificate&#x28;PREGC&#x29;,Duplicate Registration Certificate&#x28;PDURC&#x29;,Good S',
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
