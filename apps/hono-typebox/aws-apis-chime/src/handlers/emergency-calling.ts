import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const emergencyCallingHandler = new Hono().post(
  '/emergency-calling/address',
  tbValidator(
    'header',
    Type.Object({
      'x-amz-content-sha256': Type.Optional(Type.String()),
      'x-amz-date': Type.Optional(Type.String()),
      'x-amz-algorithm': Type.Optional(Type.String()),
      'x-amz-credential': Type.Optional(Type.String()),
      'x-amz-security-token': Type.Optional(Type.String()),
      'x-amz-signature': Type.Optional(Type.String()),
      'x-amz-signedheaders': Type.Optional(Type.String()),
    }),
  ),
  tbValidator(
    'json',
    Type.Object({
      AwsAccountId: Type.String({ pattern: '.*\\S.*', description: 'The AWS account ID.' }),
      StreetNumber: Type.String({
        pattern: '.*\\S.*',
        description: 'The address street number, such as <code>200</code> or <code>2121</code>.',
      }),
      StreetInfo: Type.String({
        pattern: '.*\\S.*',
        description: 'The address street information, such as <code>8th Avenue</code>.',
      }),
      City: Type.String({
        pattern: '.*\\S.*',
        description: 'The address city, such as <code>Portland</code>.',
      }),
      State: Type.String({
        pattern: '.*\\S.*',
        description: 'The address state, such as <code>ME</code>.',
      }),
      Country: Type.String({
        pattern: '.*\\S.*',
        description: 'The address country, such as <code>US</code>. ',
      }),
      PostalCode: Type.String({
        pattern: '.*\\S.*',
        description: 'The address postal code, such as <code>04352</code>.',
      }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
