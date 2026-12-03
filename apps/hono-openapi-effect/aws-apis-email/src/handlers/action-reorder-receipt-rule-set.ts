import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import {
  RuleSetDoesNotExistExceptionSchema,
  ReceiptRuleNameSchema,
  RuleDoesNotExistExceptionSchema,
  ReorderReceiptRuleSetResponseSchema,
} from '../components'

export const actionReorderReceiptRuleSetHandler = new Hono()
  .get(
    '/#Action=ReorderReceiptRuleSet',
    describeRoute({
      operationId: 'GET_ReorderReceiptRuleSet',
      description:
        '<p>Reorders the receipt rules within a receipt rule set.</p> <note> <p>All of the rules in the rule set must be represented in this request. That is, this API will return an error if the reorder request doesn\'t explicitly position all of the rules.</p> </note> <p>For information about managing receipt rule sets, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-managing-receipt-rule-sets.html">Amazon SES Developer Guide</a>.</p> <p>You can execute this operation no more than once per second.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(ReorderReceiptRuleSetResponseSchema)),
            },
          },
        },
        '480': {
          description: 'RuleSetDoesNotExistException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(RuleSetDoesNotExistExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'RuleDoesNotExistException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(RuleDoesNotExistExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          RuleSetName: Schema.String,
          RuleNames: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(ReceiptRuleNameSchema)),
          ),
          Action: Schema.Literal('ReorderReceiptRuleSet'),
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
    '/#Action=ReorderReceiptRuleSet',
    describeRoute({
      operationId: 'POST_ReorderReceiptRuleSet',
      description:
        '<p>Reorders the receipt rules within a receipt rule set.</p> <note> <p>All of the rules in the rule set must be represented in this request. That is, this API will return an error if the reorder request doesn\'t explicitly position all of the rules.</p> </note> <p>For information about managing receipt rule sets, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/receiving-email-managing-receipt-rule-sets.html">Amazon SES Developer Guide</a>.</p> <p>You can execute this operation no more than once per second.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(ReorderReceiptRuleSetResponseSchema)),
            },
          },
        },
        '480': {
          description: 'RuleSetDoesNotExistException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(RuleSetDoesNotExistExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'RuleDoesNotExistException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(RuleDoesNotExistExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('ReorderReceiptRuleSet'),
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
