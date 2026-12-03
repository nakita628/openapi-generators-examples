import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const operationCancelJobActionCancelJobHandler = new Hono()
  .get(
    '/#Operation=CancelJob&Action=CancelJob',
    tbValidator(
      'query',
      Type.Object({
        AWSAccessKeyId: Type.String(),
        Action: Type.Literal('CancelJob'),
        SignatureMethod: Type.String(),
        SignatureVersion: Type.String(),
        Timestamp: Type.String(),
        Version: Type.Literal('2010-06-01'),
        Signature: Type.String(),
        JobId: Type.String({
          description: 'A unique identifier which refers to a particular job.',
        }),
        APIVersion: Type.Optional(
          Type.String({ description: 'Specifies the version of the client tool.' }),
        ),
        Operation: Type.Literal('CancelJob'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Operation=CancelJob&Action=CancelJob',
    tbValidator(
      'query',
      Type.Object({
        AWSAccessKeyId: Type.String(),
        Action: Type.Literal('CancelJob'),
        SignatureMethod: Type.String(),
        SignatureVersion: Type.String(),
        Timestamp: Type.String(),
        Version: Type.Literal('2010-06-01'),
        Signature: Type.String(),
        Operation: Type.Literal('CancelJob'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
