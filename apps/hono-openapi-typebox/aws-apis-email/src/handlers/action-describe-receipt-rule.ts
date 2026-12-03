import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  RuleSetDoesNotExistExceptionSchema,
  RuleDoesNotExistExceptionSchema,
  DescribeReceiptRuleResponseSchema,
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

export const actionDescribeReceiptRuleHandler = new Hono()
  .get(
    '/#Action=DescribeReceiptRule',
    describeRoute({
      operationId: 'GET_DescribeReceiptRule',
      description:
        '<p>Returns the details of the specified receipt rule.</p> <p>For information about setting up receipt rules, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-receipt-rules.html">Amazon SES Developer Guide</a>.</p> <p>You can execute this operation no more than once per second.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(DescribeReceiptRuleResponseSchema)) },
          },
        },
        '480': {
          description: 'RuleDoesNotExistException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(RuleDoesNotExistExceptionSchema)) },
          },
        },
        '481': {
          description: 'RuleSetDoesNotExistException',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(RuleSetDoesNotExistExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          RuleSetName: Type.String(),
          RuleName: Type.String(),
          Action: Type.Literal('DescribeReceiptRule'),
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
    '/#Action=DescribeReceiptRule',
    describeRoute({
      operationId: 'POST_DescribeReceiptRule',
      description:
        '<p>Returns the details of the specified receipt rule.</p> <p>For information about setting up receipt rules, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-receipt-rules.html">Amazon SES Developer Guide</a>.</p> <p>You can execute this operation no more than once per second.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(DescribeReceiptRuleResponseSchema)) },
          },
        },
        '480': {
          description: 'RuleDoesNotExistException',
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(RuleDoesNotExistExceptionSchema)) },
          },
        },
        '481': {
          description: 'RuleSetDoesNotExistException',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(RuleSetDoesNotExistExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          Action: Type.Literal('DescribeReceiptRule'),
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
