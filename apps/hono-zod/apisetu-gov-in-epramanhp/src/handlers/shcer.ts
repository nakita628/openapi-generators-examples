import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { ConsentArtifactSchemaSchema } from '../components'

export const shcerHandler = new Hono().post(
  '/shcer/certificate',
  sValidator(
    'json',
    z.object({
      certificateParameters: z
        .object({
          Name: z
            .string()
            .meta({ description: 'Applicant Name', examples: ['4 Characters of Name'] }),
          RefNo: z.string().meta({ description: 'Certificate Id', examples: ['XXXX/XX/2017'] }),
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
