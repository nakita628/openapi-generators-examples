import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { ConsentArtifactSchemaSchema } from '../components'

export const incerHandler = new Hono().post(
  '/incer/certificate',
  sValidator(
    'json',
    z.object({
      certificateParameters: z
        .object({
          RefNo: z
            .string()
            .meta({ description: 'Application Reference No', examples: ['EWSXX/2019/XXXXX'] }),
          TokenNo: z.string().meta({ description: 'Token No', examples: ['D5251412'] }),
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
