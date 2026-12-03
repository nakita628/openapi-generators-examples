import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ConfigurationSetDoesNotExistExceptionSchema,
  FromEmailAddressNotVerifiedExceptionSchema,
  CustomVerificationEmailTemplateDoesNotExistExceptionSchema,
  MessageRejectedSchema,
  SendCustomVerificationEmailResponseSchema,
  ProductionAccessNotGrantedExceptionSchema,
} from '../components'

export const actionSendCustomVerificationEmailHandler = new Hono()
  .get(
    '/#Action=SendCustomVerificationEmail',
    describeRoute({
      operationId: 'GET_SendCustomVerificationEmail',
      description:
        '<p>Adds an email address to the list of identities for your Amazon SES account in the current AWS Region and attempts to verify it. As a result of executing this operation, a customized verification email is sent to the specified address.</p> <p>To use this operation, you must first create a custom verification email template. For more information about creating and using custom verification email templates, see <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/custom-verification-emails.html">Using Custom Verification Email Templates</a> in the <i>Amazon SES Developer Guide</i>.</p> <p>You can execute this operation no more than once per second.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(SendCustomVerificationEmailResponseSchema) } },
        },
        '480': {
          description: 'MessageRejected',
          content: { 'text/xml': { schema: resolver(MessageRejectedSchema) } },
        },
        '481': {
          description: 'ConfigurationSetDoesNotExistException',
          content: {
            'text/xml': { schema: resolver(ConfigurationSetDoesNotExistExceptionSchema) },
          },
        },
        '482': {
          description: 'CustomVerificationEmailTemplateDoesNotExistException',
          content: {
            'text/xml': {
              schema: resolver(CustomVerificationEmailTemplateDoesNotExistExceptionSchema),
            },
          },
        },
        '483': {
          description: 'FromEmailAddressNotVerifiedException',
          content: { 'text/xml': { schema: resolver(FromEmailAddressNotVerifiedExceptionSchema) } },
        },
        '484': {
          description: 'ProductionAccessNotGrantedException',
          content: { 'text/xml': { schema: resolver(ProductionAccessNotGrantedExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({
        EmailAddress: v.string(),
        TemplateName: v.string(),
        ConfigurationSetName: v.optional(v.string()),
        Action: v.literal('SendCustomVerificationEmail'),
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
    '/#Action=SendCustomVerificationEmail',
    describeRoute({
      operationId: 'POST_SendCustomVerificationEmail',
      description:
        '<p>Adds an email address to the list of identities for your Amazon SES account in the current AWS Region and attempts to verify it. As a result of executing this operation, a customized verification email is sent to the specified address.</p> <p>To use this operation, you must first create a custom verification email template. For more information about creating and using custom verification email templates, see <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/custom-verification-emails.html">Using Custom Verification Email Templates</a> in the <i>Amazon SES Developer Guide</i>.</p> <p>You can execute this operation no more than once per second.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(SendCustomVerificationEmailResponseSchema) } },
        },
        '480': {
          description: 'MessageRejected',
          content: { 'text/xml': { schema: resolver(MessageRejectedSchema) } },
        },
        '481': {
          description: 'ConfigurationSetDoesNotExistException',
          content: {
            'text/xml': { schema: resolver(ConfigurationSetDoesNotExistExceptionSchema) },
          },
        },
        '482': {
          description: 'CustomVerificationEmailTemplateDoesNotExistException',
          content: {
            'text/xml': {
              schema: resolver(CustomVerificationEmailTemplateDoesNotExistExceptionSchema),
            },
          },
        },
        '483': {
          description: 'FromEmailAddressNotVerifiedException',
          content: { 'text/xml': { schema: resolver(FromEmailAddressNotVerifiedExceptionSchema) } },
        },
        '484': {
          description: 'ProductionAccessNotGrantedException',
          content: { 'text/xml': { schema: resolver(ProductionAccessNotGrantedExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({
        Action: v.literal('SendCustomVerificationEmail'),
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
