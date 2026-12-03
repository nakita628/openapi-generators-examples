import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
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
      type({
        Template: type({
          TemplateName: type(TemplateNameSchema).and(
            type('unknown').describe(
              'The name of the template. You will refer to this name when you send email using the <code>SendTemplatedEmail</code> or <code>SendBulkTemplatedEmail</code> operations.',
            ),
          ),
          'SubjectPart?': type(SubjectPartSchema).and(
            type('unknown').describe('The subject line of the email.'),
          ),
          'TextPart?': type(TextPartSchema).and(
            type('unknown').describe(
              'The email body that will be visible to recipients whose email clients do not display HTML.',
            ),
          ),
          'HtmlPart?': type(HtmlPartSchema).and(
            type('unknown').describe('The HTML body of the email.'),
          ),
        }).describe(
          'The content of the email, composed of a subject line, an HTML part, and a text-only part.',
        ),
        Action: "'UpdateTemplate'",
        Version: "'2010-12-01'",
      }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=UpdateTemplate',
    sValidator('query', type({ Action: "'UpdateTemplate'", Version: "'2010-12-01'" })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
