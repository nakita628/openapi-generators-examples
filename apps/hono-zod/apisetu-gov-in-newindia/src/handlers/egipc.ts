import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { ConsentArtifactSchemaSchema } from '../components'

export const egipcHandler = new Hono().post(
  '/egipc/certificate',
  sValidator(
    'json',
    z.object({
      certificateParameters: z
        .object({
          FullName: z.string().meta({ description: 'Full name', examples: ['Sunil Kumar'] }),
          UDF1: z
            .string()
            .meta({ description: 'Policy Number', examples: ['1301002334568097565'] }),
          UDF2: z.string().meta({ description: 'Customer Id', examples: ['PO98765432'] }),
          UDF3: z.string().meta({ description: 'Policy Start Date', examples: ['DD/MM/YYYY'] }),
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
