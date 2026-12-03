import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    validator(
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
    validator(
      'query',
      v.object({ Action: v.literal('UpdateTemplate'), Version: v.literal('2010-12-01') }),
    ),
    validator(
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
