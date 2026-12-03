import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { ConsentArtifactSchemaSchema } from '../components'

export const tetmsHandler = new Hono().post(
  '/tetms/certificate',
  sValidator(
    'json',
    z.object({
      certificateParameters: z
        .object({
          FullName: z.string().meta({ description: 'Full name', examples: ['Sunil Kumar'] }),
          rollno: z.string().meta({ description: 'Roll No', examples: ['X1000XXX'] }),
          year_month: z
            .string()
            .meta({ description: 'Year-Month', examples: ['2018-DEC,2019-JUL,2019-DEC'] }),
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
