import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import {
  TemplateNameSchema,
  SubjectPartSchema,
  TextPartSchema,
  HtmlPartSchema,
} from '../components'

export const actionUpdateTemplateHandler = new Hono()
  .get(
    '/#Action=UpdateTemplate',
    sValidator(
      'query',
      v.object({
        Template: v.pipe(
          v.object({
            TemplateName: v.intersect([
              TemplateNameSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The name of the template. You will refer to this name when you send email using the <code>SendTemplatedEmail</code> or <code>SendBulkTemplatedEmail</code> operations.',
                ),
              ),
            ]),
            SubjectPart: v.optional(
              v.intersect([
                SubjectPartSchema,
                v.pipe(v.any(), v.description('The subject line of the email.')),
              ]),
            ),
            TextPart: v.optional(
              v.intersect([
                TextPartSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The email body that will be visible to recipients whose email clients do not display HTML.',
                  ),
                ),
              ]),
            ),
            HtmlPart: v.optional(
              v.intersect([
                HtmlPartSchema,
                v.pipe(v.any(), v.description('The HTML body of the email.')),
              ]),
            ),
          }),
          v.description(
            'The content of the email, composed of a subject line, an HTML part, and a text-only part.',
          ),
        ),
        Action: v.literal('UpdateTemplate'),
        Version: v.literal('2010-12-01'),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=UpdateTemplate',
    sValidator(
      'query',
      v.object({ Action: v.literal('UpdateTemplate'), Version: v.literal('2010-12-01') }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
