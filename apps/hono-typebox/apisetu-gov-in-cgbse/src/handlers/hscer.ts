import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { ConsentArtifactSchemaSchema } from '../components'

export const hscerHandler = new Hono().post(
  '/hscer/certificate',
  tbValidator(
    'json',
    Type.Object({
      certificateParameters: Type.Optional(
        Type.Object({
          FullName: Type.String({ description: 'Full name', examples: ['Sunil Kumar'] }),
          examtype: Type.String({
            description: 'Examination Type',
            examples: ['Main,Supplementary'],
          }),
          rollno: Type.String({ description: 'Roll No', examples: ['1XX100XXXX'] }),
          year: Type.String({
            description: 'Year',
            examples: [
              '2001,2002,2003,2004,2005,2006,2007,2008,2009,2010,2011,2012,2013,2014,2015,2016,2017',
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
