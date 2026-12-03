import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { ConsentArtifactSchemaSchema } from '../components'

export const sscerHandler = new Hono().post(
  '/sscer/certificate',
  sValidator(
    'json',
    z.object({
      certificateParameters: z
        .object({
          Cent: z.string().meta({ description: 'Roll', examples: ['B18-006'] }),
          MName: z.string().meta({ description: 'Mother Name', examples: ['Sana Khan'] }),
          Name: z.string().meta({ description: 'Name', examples: ['Abdul Khan'] }),
          RROLL: z.string().meta({ description: 'No.', examples: ['XXX6'] }),
          YEAR: z.string().meta({ description: 'Year', examples: ['2018'] }),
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
