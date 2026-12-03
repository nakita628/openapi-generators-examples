import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        TemplateName: z.string(),
        FromEmailAddress: z.string().exactOptional(),
        TemplateSubject: z.string().exactOptional(),
        TemplateContent: z.string().exactOptional(),
        SuccessRedirectionURL: z.string().exactOptional(),
        FailureRedirectionURL: z.string().exactOptional(),
        Action: z.literal('UpdateCustomVerificationEmailTemplate'),
        Version: z.literal('2010-12-01'),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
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
      z.object({
        Action: z.literal('UpdateCustomVerificationEmailTemplate'),
        Version: z.literal('2010-12-01'),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
