import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { ConsentArtifactSchemaSchema } from '../components'

export const dgcerHandler = new Hono().post(
  '/dgcer/certificate',
  sValidator(
    'json',
    z.object({
      certificateParameters: z
        .object({
          DEGREE: z
            .string()
            .meta({
              description: 'Degree Name',
              examples: [
                'BACHELOR OF ENGINEERING,BACHELOR OF COMPUTER APPLICATIONS,BACHELOR OF JOURNALISM,BACHELOR OF BUSINES',
              ],
            }),
          FullName: z.string().meta({ description: 'Full name', examples: ['Sunil Kumar'] }),
          RROLL: z.string().meta({ description: 'Roll No.', examples: ['I086010055'] }),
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
