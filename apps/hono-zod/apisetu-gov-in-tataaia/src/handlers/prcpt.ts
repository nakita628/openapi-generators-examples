import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { ConsentArtifactSchemaSchema } from '../components'

export const prcptHandler = new Hono().post(
  '/prcpt/certificate',
  sValidator(
    'json',
    z.object({
      certificateParameters: z
        .object({
          FullName: z.string().meta({ description: 'Full name', examples: ['Sunil Kumar'] }),
          PI_DOB: z.string().meta({ description: 'Date of Birth', examples: ['28-01-2016'] }),
          PI_FIN_YEAR: z
            .string()
            .meta({ description: 'Financial Year', examples: ['Previous Year, Current Year'] }),
          PI_POLICYNBR: z.string().meta({ description: 'Policy No', examples: ['C000000217'] }),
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
