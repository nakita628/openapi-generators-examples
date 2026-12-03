import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  GetCustomVerificationEmailTemplateResponseSchema,
  CustomVerificationEmailTemplateDoesNotExistExceptionSchema,
} from '../components'

export const actionGetCustomVerificationEmailTemplateHandler = new Hono()
  .get(
    '/#Action=GetCustomVerificationEmailTemplate',
    describeRoute({
      operationId: 'GET_GetCustomVerificationEmailTemplate',
      description:
        '<p>Returns the custom email verification template for the template name you specify.</p> <p>For more information about custom verification email templates, see <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/custom-verification-emails.html">Using Custom Verification Email Templates</a> in the <i>Amazon SES Developer Guide</i>.</p> <p>You can execute this operation no more than once per second.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(GetCustomVerificationEmailTemplateResponseSchema) },
          },
        },
        '480': {
          description: 'CustomVerificationEmailTemplateDoesNotExistException',
          content: {
            'text/xml': {
              schema: resolver(CustomVerificationEmailTemplateDoesNotExistExceptionSchema),
            },
          },
        },
      },
    }),
    validator(
      'query',
      type({
        TemplateName: 'string',
        Action: "'GetCustomVerificationEmailTemplate'",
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
    '/#Action=GetCustomVerificationEmailTemplate',
    describeRoute({
      operationId: 'POST_GetCustomVerificationEmailTemplate',
      description:
        '<p>Returns the custom email verification template for the template name you specify.</p> <p>For more information about custom verification email templates, see <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/custom-verification-emails.html">Using Custom Verification Email Templates</a> in the <i>Amazon SES Developer Guide</i>.</p> <p>You can execute this operation no more than once per second.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(GetCustomVerificationEmailTemplateResponseSchema) },
          },
        },
        '480': {
          description: 'CustomVerificationEmailTemplateDoesNotExistException',
          content: {
            'text/xml': {
              schema: resolver(CustomVerificationEmailTemplateDoesNotExistExceptionSchema),
            },
          },
        },
      },
    }),
    validator(
      'query',
      type({ Action: "'GetCustomVerificationEmailTemplate'", Version: "'2010-12-01'" }),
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
