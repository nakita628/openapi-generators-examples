import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { ConsentArtifactSchemaSchema } from '../components'

export const btcerHandler = new Hono().post(
  '/btcer/certificate',
  sValidator(
    'json',
    z.object({
      certificateParameters: z
        .object({
          Cert_Type: z
            .string()
            .meta({
              description: 'Type of Certificate',
              examples: ['Birth_Certificate,Still_Birth_Certificate'],
            }),
          DateofEvent: z.string().meta({ description: 'Date of Birth', examples: ['dd-mm-yyyy'] }),
          RegisNumber: z
            .string()
            .meta({ description: 'Registration Number', examples: ['081290010000006003XX'] }),
          Year: z
            .string()
            .meta({
              description: 'Year of Registration',
              examples: ['2015,2016,2017,2018,2019,2020'],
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
