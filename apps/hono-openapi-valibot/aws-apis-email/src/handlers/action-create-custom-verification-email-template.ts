import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  LimitExceededExceptionSchema,
  CustomVerificationEmailTemplateAlreadyExistsExceptionSchema,
  FromEmailAddressNotVerifiedExceptionSchema,
  CustomVerificationEmailInvalidContentExceptionSchema,
} from '../components'

export const actionCreateCustomVerificationEmailTemplateHandler = new Hono()
  .get(
    '/#Action=CreateCustomVerificationEmailTemplate',
    describeRoute({
      operationId: 'GET_CreateCustomVerificationEmailTemplate',
      description:
        '<p>Creates a new custom verification email template.</p> <p>For more information about custom verification email templates, see <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/custom-verification-emails.html">Using Custom Verification Email Templates</a> in the <i>Amazon SES Developer Guide</i>.</p> <p>You can execute this operation no more than once per second.</p>',
      responses: {
        '200': { description: 'Success' },
        '480': {
          description: 'CustomVerificationEmailTemplateAlreadyExistsException',
          content: {
            'text/xml': {
              schema: resolver(CustomVerificationEmailTemplateAlreadyExistsExceptionSchema),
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
        '483': {
          description: 'LimitExceededException',
          content: { 'text/xml': { schema: resolver(LimitExceededExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({
        TemplateName: v.string(),
        FromEmailAddress: v.string(),
        TemplateSubject: v.string(),
        TemplateContent: v.string(),
        SuccessRedirectionURL: v.string(),
        FailureRedirectionURL: v.string(),
        Action: v.literal('CreateCustomVerificationEmailTemplate'),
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
    '/#Action=CreateCustomVerificationEmailTemplate',
    describeRoute({
      operationId: 'POST_CreateCustomVerificationEmailTemplate',
      description:
        '<p>Creates a new custom verification email template.</p> <p>For more information about custom verification email templates, see <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/custom-verification-emails.html">Using Custom Verification Email Templates</a> in the <i>Amazon SES Developer Guide</i>.</p> <p>You can execute this operation no more than once per second.</p>',
      responses: {
        '200': { description: 'Success' },
        '480': {
          description: 'CustomVerificationEmailTemplateAlreadyExistsException',
          content: {
            'text/xml': {
              schema: resolver(CustomVerificationEmailTemplateAlreadyExistsExceptionSchema),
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
        '483': {
          description: 'LimitExceededException',
          content: { 'text/xml': { schema: resolver(LimitExceededExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({
        Action: v.literal('CreateCustomVerificationEmailTemplate'),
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
