import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const actionCreateCustomVerificationEmailTemplateHandler = new Hono()
  .get(
    '/#Action=CreateCustomVerificationEmailTemplate',
    tbValidator(
      'query',
      Type.Object({
        TemplateName: Type.String(),
        FromEmailAddress: Type.String(),
        TemplateSubject: Type.String(),
        TemplateContent: Type.String(),
        SuccessRedirectionURL: Type.String(),
        FailureRedirectionURL: Type.String(),
        Action: Type.Literal('CreateCustomVerificationEmailTemplate'),
        Version: Type.Literal('2010-12-01'),
      }),
    ),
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=CreateCustomVerificationEmailTemplate',
    tbValidator(
      'query',
      Type.Object({
        Action: Type.Literal('CreateCustomVerificationEmailTemplate'),
        Version: Type.Literal('2010-12-01'),
      }),
    ),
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
    (c) => { throw new Error('Not implemented') },
  )
