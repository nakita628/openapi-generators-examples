import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        EmailAddress: z.string(),
        TemplateName: z.string(),
        ConfigurationSetName: z.string().exactOptional(),
        Action: z.literal('SendCustomVerificationEmail'),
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
      z.object({
        Action: z.literal('SendCustomVerificationEmail'),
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
