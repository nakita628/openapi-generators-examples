import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { ConsentArtifactSchemaSchema } from '../components'

export const skmstHandler = new Hono().post(
  '/skmst/certificate',
  sValidator(
    'json',
    z.object({
      certificateParameters: z
        .object({
          txt10thRollNo: z
            .string()
            .meta({ description: '10thRollNumber', examples: ['eg 000000001'] }),
          txtCandidateAppSeq: z
            .string()
            .meta({ description: 'Registration Number', examples: ['0000001'] }),
          txtExamDate: z.string().meta({ description: 'ExamDate', examples: ['yyyy-mm-dd'] }),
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
