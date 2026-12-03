import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const actionListDomainsHandler = new Hono()
  .get(
    '/#Action=ListDomains',
    tbValidator(
      'query',
      Type.Object({
        AWSAccessKeyId: Type.String(),
        Action: Type.Literal('ListDomains'),
        SignatureMethod: Type.String(),
        SignatureVersion: Type.String(),
        Timestamp: Type.String(),
        Version: Type.Literal('2009-04-15'),
        Signature: Type.String(),
        MaxNumberOfDomains: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        NextToken: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=ListDomains',
    tbValidator(
      'query',
      Type.Object({
        AWSAccessKeyId: Type.String(),
        Action: Type.Literal('ListDomains'),
        SignatureMethod: Type.String(),
        SignatureVersion: Type.String(),
        Timestamp: Type.String(),
        Version: Type.Literal('2009-04-15'),
        Signature: Type.String(),
        MaxNumberOfDomains: Type.Optional(Type.String()),
        NextToken: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
