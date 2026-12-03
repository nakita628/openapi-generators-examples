import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { ConsentArtifactSchemaSchema } from '../components'

export const spcerHandler = new Hono().post(
  '/spcer/certificate',
  tbValidator(
    'json',
    Type.Object({
      certificateParameters: Type.Optional(
        Type.Object({
          FullName: Type.String({ description: 'Full name', examples: ['Sunil Kumar'] }),
          exsession: Type.String({ description: 'Exam Session', examples: ['MAR or OCT'] }),
          rollnumber: Type.String({ description: 'Seat No', examples: ['C183286'] }),
          totalmarks: Type.String({ description: 'Total Marks', examples: ['517'] }),
          year: Type.String({ description: 'Year', examples: ['2015'] }),
        }),
      ),
      consentArtifact: Type.Optional(ConsentArtifactSchemaSchema),
      format: Type.Union([Type.Literal('xml'), Type.Literal('pdf')], {
        description: 'The format of the certificate in response.',
      }),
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
