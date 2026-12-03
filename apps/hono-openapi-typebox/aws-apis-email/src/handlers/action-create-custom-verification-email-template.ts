import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  LimitExceededExceptionSchema,
  CustomVerificationEmailTemplateAlreadyExistsExceptionSchema,
  FromEmailAddressNotVerifiedExceptionSchema,
  CustomVerificationEmailInvalidContentExceptionSchema,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
              schema: resolver(
                toStandardSchemaV1(CustomVerificationEmailTemplateAlreadyExistsExceptionSchema),
              ),
            },
          },
        },
        '481': {
          description: 'FromEmailAddressNotVerifiedException',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(FromEmailAddressNotVerifiedExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'CustomVerificationEmailInvalidContentException',
          content: {
            'text/xml': {
              schema: resolver(
                toStandardSchemaV1(CustomVerificationEmailInvalidContentExceptionSchema),
              ),
            },
          },
        },
        '483': {
          description: 'LimitExceededException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(LimitExceededExceptionSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          TemplateName: Type.String(),
          FromEmailAddress: Type.String(),
          TemplateSubject: Type.String(),
          TemplateContent: Type.String(),
          SuccessRedirectionURL: Type.String(),
          FailureRedirectionURL: Type.String(),
          Action: Type.Literal('CreateCustomVerificationEmailTemplate'),
          Version: Type.Literal('2010-12-01'),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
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
              schema: resolver(
                toStandardSchemaV1(CustomVerificationEmailTemplateAlreadyExistsExceptionSchema),
              ),
            },
          },
        },
        '481': {
          description: 'FromEmailAddressNotVerifiedException',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(FromEmailAddressNotVerifiedExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'CustomVerificationEmailInvalidContentException',
          content: {
            'text/xml': {
              schema: resolver(
                toStandardSchemaV1(CustomVerificationEmailInvalidContentExceptionSchema),
              ),
            },
          },
        },
        '483': {
          description: 'LimitExceededException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(LimitExceededExceptionSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          Action: Type.Literal('CreateCustomVerificationEmailTemplate'),
          Version: Type.Literal('2010-12-01'),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
