import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { ConsentArtifactSchemaSchema } from '../components'

export const mripcHandler = new Hono().post(
  '/mripc/certificate',
  sValidator(
    'json',
    z.object({
      certificateParameters: z
        .object({
          customer_Id: z.string().meta({ description: 'Customer No', examples: ['9520949605'] }),
          policy_Number: z
            .string()
            .meta({ description: 'Policy Number', examples: ['500100501910002284'] }),
          policy_StartDate: z
            .string()
            .meta({ description: 'Policy Start Date', examples: ['06/03/2020'] }),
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
