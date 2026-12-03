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
          FullName: z.string().meta({ description: 'Full name', examples: ['Sunil Kumar'] }),
          exsession: z.string().meta({ description: 'Exam Session', examples: ['MAR or OCT'] }),
          rollnumber: z.string().meta({ description: 'Seat No', examples: ['C183286'] }),
          totalmarks: z.string().meta({ description: 'Total Marks', examples: ['517'] }),
          year: z.string().meta({ description: 'Year', examples: ['2015'] }),
        })
        .exactOptional(),
      consentArtifact: ConsentArtifactSchemaSchema.exactOptional(),
      format: z
        .enum(['xml', 'pdf'])
        .meta({ description: 'The format of the certificate in response.' }),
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
