import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import {
  TemplateNameSchema,
  SubjectPartSchema,
  TextPartSchema,
  HtmlPartSchema,
} from '../components'

export const actionCreateTemplateHandler = new Hono()
  .get(
    '/#Action=CreateTemplate',
    tbValidator(
      'query',
      Type.Object({
        Template: Type.Object(
          {
            TemplateName: Type.Intersect([
              TemplateNameSchema,
              Type.Any({
                description:
                  'The name of the template. You will refer to this name when you send email using the <code>SendTemplatedEmail</code> or <code>SendBulkTemplatedEmail</code> operations.',
              }),
            ]),
            SubjectPart: Type.Optional(
              Type.Intersect([
                SubjectPartSchema,
                Type.Any({ description: 'The subject line of the email.' }),
              ]),
            ),
            TextPart: Type.Optional(
              Type.Intersect([
                TextPartSchema,
                Type.Any({
                  description:
                    'The email body that will be visible to recipients whose email clients do not display HTML.',
                }),
              ]),
            ),
            HtmlPart: Type.Optional(
              Type.Intersect([
                HtmlPartSchema,
                Type.Any({ description: 'The HTML body of the email.' }),
              ]),
            ),
          },
          {
            description:
              'The content of the email, composed of a subject line, an HTML part, and a text-only part.',
          },
        ),
        Action: Type.Literal('CreateTemplate'),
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
    '/#Action=CreateTemplate',
    tbValidator(
      'query',
      Type.Object({ Action: Type.Literal('CreateTemplate'), Version: Type.Literal('2010-12-01') }),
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
