import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  TemplateNameSchema,
  SubjectPartSchema,
  TextPartSchema,
  HtmlPartSchema,
  InvalidTemplateExceptionSchema,
  TemplateDoesNotExistExceptionSchema,
  UpdateTemplateResponseSchema,
} from '../components'

export const actionUpdateTemplateHandler = new Hono()
  .get(
    '/#Action=UpdateTemplate',
    describeRoute({
      operationId: 'GET_UpdateTemplate',
      description:
        '<p>Updates an email template. Email templates enable you to send personalized email to one or more destinations in a single API operation. For more information, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/send-personalized-email-api.html">Amazon SES Developer Guide</a>.</p> <p>You can execute this operation no more than once per second.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(UpdateTemplateResponseSchema) } },
        },
        '480': {
          description: 'TemplateDoesNotExistException',
          content: { 'text/xml': { schema: resolver(TemplateDoesNotExistExceptionSchema) } },
        },
        '481': {
          description: 'InvalidTemplateException',
          content: { 'text/xml': { schema: resolver(InvalidTemplateExceptionSchema) } },
        },
      },
    }),
    validator(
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
    validator(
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
    describeRoute({
      operationId: 'POST_UpdateTemplate',
      description:
        '<p>Updates an email template. Email templates enable you to send personalized email to one or more destinations in a single API operation. For more information, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/send-personalized-email-api.html">Amazon SES Developer Guide</a>.</p> <p>You can execute this operation no more than once per second.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(UpdateTemplateResponseSchema) } },
        },
        '480': {
          description: 'TemplateDoesNotExistException',
          content: { 'text/xml': { schema: resolver(TemplateDoesNotExistExceptionSchema) } },
        },
        '481': {
          description: 'InvalidTemplateException',
          content: { 'text/xml': { schema: resolver(InvalidTemplateExceptionSchema) } },
        },
      },
    }),
    validator('query', type({ Action: "'UpdateTemplate'", Version: "'2010-12-01'" })),
    validator(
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
