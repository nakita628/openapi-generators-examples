import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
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
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(GetCustomVerificationEmailTemplateResponseSchema),
              ),
            },
          },
        },
        '480': {
          description: 'CustomVerificationEmailTemplateDoesNotExistException',
          content: {
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  CustomVerificationEmailTemplateDoesNotExistExceptionSchema,
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          TemplateName: Schema.String,
          Action: Schema.Literal('GetCustomVerificationEmailTemplate'),
          Version: Schema.Literal('2010-12-01'),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-amz-content-sha256': Schema.optionalKey(Schema.String),
          'x-amz-date': Schema.optionalKey(Schema.String),
          'x-amz-algorithm': Schema.optionalKey(Schema.String),
          'x-amz-credential': Schema.optionalKey(Schema.String),
          'x-amz-security-token': Schema.optionalKey(Schema.String),
          'x-amz-signature': Schema.optionalKey(Schema.String),
          'x-amz-signedheaders': Schema.optionalKey(Schema.String),
        }),
      ),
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
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(GetCustomVerificationEmailTemplateResponseSchema),
              ),
            },
          },
        },
        '480': {
          description: 'CustomVerificationEmailTemplateDoesNotExistException',
          content: {
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  CustomVerificationEmailTemplateDoesNotExistExceptionSchema,
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('GetCustomVerificationEmailTemplate'),
          Version: Schema.Literal('2010-12-01'),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-amz-content-sha256': Schema.optionalKey(Schema.String),
          'x-amz-date': Schema.optionalKey(Schema.String),
          'x-amz-algorithm': Schema.optionalKey(Schema.String),
          'x-amz-credential': Schema.optionalKey(Schema.String),
          'x-amz-security-token': Schema.optionalKey(Schema.String),
          'x-amz-signature': Schema.optionalKey(Schema.String),
          'x-amz-signedheaders': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
