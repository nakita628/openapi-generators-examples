import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { ConsentArtifactSchemaSchema } from '../components'

export const dgmstHandler = new Hono().post(
  '/dgmst/certificate',
  tbValidator(
    'json',
    Type.Object({
      certificateParameters: Type.Optional(
        Type.Object({
          FullName: Type.String({ description: 'Full name', examples: ['Sunil Kumar'] }),
          RROLL: Type.String({ description: 'Student Roll Number', examples: ['17001020013'] }),
          SEM: Type.String({
            description: 'Semester / Year',
            examples: [
              '1 / First Year,2 / First Year,3 / Second Year,4 / Second Year,5 / Third Year,6 / Third Year',
            ],
          }),
        }),
      ),
      consentArtifact: Type.Optional(ConsentArtifactSchemaSchema),
      format: Type.Literal('pdf', { description: 'The format of the certificate in response.' }),
      txnId: Type.String({
        format: 'uuid',
        description:
          'A unique transaction id for this request in UUID format. It is used for tracking the request.',
        examples: ['f7f1469c-29b0-4325-9dfc-c567200a70f7'],
      }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
