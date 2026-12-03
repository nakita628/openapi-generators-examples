import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { ConsentArtifactSchemaSchema } from '../components'

export const srcerHandler = new Hono().post(
  '/srcer/certificate',
  sValidator(
    'json',
    z.object({
      certificateParameters: z
        .object({
          UID: z.string().meta({ description: 'Aadhaar number', examples: ['123412341234'] }),
          lino: z.string().meta({ description: 'Licence No', examples: ['SAS2F2803'] }),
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
