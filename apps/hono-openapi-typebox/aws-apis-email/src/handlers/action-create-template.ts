import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  AlreadyExistsExceptionSchema,
  LimitExceededExceptionSchema,
  CreateTemplateResponseSchema,
  TemplateNameSchema,
  SubjectPartSchema,
  TextPartSchema,
  HtmlPartSchema,
  InvalidTemplateExceptionSchema,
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

export const actionCreateTemplateHandler = new Hono()
  .get(
    '/#Action=CreateTemplate',
    describeRoute({
      operationId: 'GET_CreateTemplate',
      description:
        '<p>Creates an email template. Email templates enable you to send personalized email to one or more destinations in a single API operation. For more information, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/send-personalized-email-api.html">Amazon SES Developer Guide</a>.</p> <p>You can execute this operation no more than once per second.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(CreateTemplateResponseSchema)) },
          },
        },
        '480': {
          description: 'AlreadyExistsException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(AlreadyExistsExceptionSchema)) },
          },
        },
        '481': {
          description: 'InvalidTemplateException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(InvalidTemplateExceptionSchema)) },
          },
        },
        '482': {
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
          Template: Type.Object(
            {
              TemplateName: Type.Intersect([
                TemplateNameSchema,
                Type.Any({
                  description:
                    'The name of the template. You will refer to this name when you send email using the <code>SendTemplatedEmail</code> or <code>SendBulkTemplatedEmail</code> operations.',
                }),
              ]),
              SubjectPart: Type.Optional(
                Type.Intersect([
                  SubjectPartSchema,
                  Type.Any({ description: 'The subject line of the email.' }),
                ]),
              ),
              TextPart: Type.Optional(
                Type.Intersect([
                  TextPartSchema,
                  Type.Any({
                    description:
                      'The email body that will be visible to recipients whose email clients do not display HTML.',
                  }),
                ]),
              ),
              HtmlPart: Type.Optional(
                Type.Intersect([
                  HtmlPartSchema,
                  Type.Any({ description: 'The HTML body of the email.' }),
                ]),
              ),
            },
            {
              description:
                'The content of the email, composed of a subject line, an HTML part, and a text-only part.',
            },
          ),
          Action: Type.Literal('CreateTemplate'),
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
    '/#Action=CreateTemplate',
    describeRoute({
      operationId: 'POST_CreateTemplate',
      description:
        '<p>Creates an email template. Email templates enable you to send personalized email to one or more destinations in a single API operation. For more information, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/send-personalized-email-api.html">Amazon SES Developer Guide</a>.</p> <p>You can execute this operation no more than once per second.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(CreateTemplateResponseSchema)) },
          },
        },
        '480': {
          description: 'AlreadyExistsException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(AlreadyExistsExceptionSchema)) },
          },
        },
        '481': {
          description: 'InvalidTemplateException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(InvalidTemplateExceptionSchema)) },
          },
        },
        '482': {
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
          Action: Type.Literal('CreateTemplate'),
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
