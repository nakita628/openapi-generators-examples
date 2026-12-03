import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  FromEmailAddressNotVerifiedExceptionSchema,
  CustomVerificationEmailInvalidContentExceptionSchema,
  CustomVerificationEmailTemplateDoesNotExistExceptionSchema,
} from '../components'

export const actionUpdateCustomVerificationEmailTemplateHandler = new Hono()
  .get(
    '/#Action=UpdateCustomVerificationEmailTemplate',
    describeRoute({
      operationId: 'GET_UpdateCustomVerificationEmailTemplate',
      description:
        '<p>Updates an existing custom verification email template.</p> <p>For more information about custom verification email templates, see <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/custom-verification-emails.html">Using Custom Verification Email Templates</a> in the <i>Amazon SES Developer Guide</i>.</p> <p>You can execute this operation no more than once per second.</p>',
      responses: {
        '200': { description: 'Success' },
        '480': {
          description: 'CustomVerificationEmailTemplateDoesNotExistException',
          content: {
            'text/xml': {
              schema: resolver(CustomVerificationEmailTemplateDoesNotExistExceptionSchema),
            },
          },
        },
        '481': {
          description: 'FromEmailAddressNotVerifiedException',
          content: { 'text/xml': { schema: resolver(FromEmailAddressNotVerifiedExceptionSchema) } },
        },
        '482': {
          description: 'CustomVerificationEmailInvalidContentException',
          content: {
            'text/xml': { schema: resolver(CustomVerificationEmailInvalidContentExceptionSchema) },
          },
        },
      },
    }),
    validator(
      'query',
      type({
        TemplateName: 'string',
        'FromEmailAddress?': 'string',
        'TemplateSubject?': 'string',
        'TemplateContent?': 'string',
        'SuccessRedirectionURL?': 'string',
        'FailureRedirectionURL?': 'string',
        Action: "'UpdateCustomVerificationEmailTemplate'",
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
    '/#Action=UpdateCustomVerificationEmailTemplate',
    describeRoute({
      operationId: 'POST_UpdateCustomVerificationEmailTemplate',
      description:
        '<p>Updates an existing custom verification email template.</p> <p>For more information about custom verification email templates, see <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/custom-verification-emails.html">Using Custom Verification Email Templates</a> in the <i>Amazon SES Developer Guide</i>.</p> <p>You can execute this operation no more than once per second.</p>',
      responses: {
        '200': { description: 'Success' },
        '480': {
          description: 'CustomVerificationEmailTemplateDoesNotExistException',
          content: {
            'text/xml': {
              schema: resolver(CustomVerificationEmailTemplateDoesNotExistExceptionSchema),
            },
          },
        },
        '481': {
          description: 'FromEmailAddressNotVerifiedException',
          content: { 'text/xml': { schema: resolver(FromEmailAddressNotVerifiedExceptionSchema) } },
        },
        '482': {
          description: 'CustomVerificationEmailInvalidContentException',
          content: {
            'text/xml': { schema: resolver(CustomVerificationEmailInvalidContentExceptionSchema) },
          },
        },
      },
    }),
    validator(
      'query',
      type({ Action: "'UpdateCustomVerificationEmailTemplate'", Version: "'2010-12-01'" }),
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
