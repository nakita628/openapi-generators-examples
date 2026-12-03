import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InvalidInputExceptionSchema,
  NoSuchEntityExceptionSchema,
  LimitExceededExceptionSchema,
  ServiceFailureExceptionSchema,
} from '../components'

export const actionDeleteSamlProviderHandler = new Hono()
  .get(
    '/#Action=DeleteSAMLProvider',
    describeRoute({
      operationId: 'GET_DeleteSAMLProvider',
      description:
        '<p>Deletes a SAML provider resource in IAM.</p> <p>Deleting the provider resource from IAM does not update any roles that reference the SAML provider resource\'s ARN as a principal in their trust policies. Any attempt to assume a role that references a non-existent provider resource ARN fails.</p> <note> <p> This operation requires <a href="https://docs.aws.amazon.com/general/latest/gr/signature-version-4.html">Signature Version 4</a>.</p> </note>',
      responses: {
        '200': { description: 'Success' },
        '480': {
          description: 'InvalidInputException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidInputExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'LimitExceededException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(LimitExceededExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'NoSuchEntityException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(NoSuchEntityExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ServiceFailureException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(ServiceFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          SAMLProviderArn: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 20, {
              expected: 'a string of at least 20 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 2048, {
              expected: 'a string of at most 2048 characters',
            }),
          ).annotate({
            description:
              '<p>The Amazon Resource Name (ARN). ARNs are unique identifiers for Amazon Web Services resources.</p> <p>For more information about ARNs, go to <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">Amazon Resource Names (ARNs)</a> in the <i>Amazon Web Services General Reference</i>. </p>',
          }),
          Action: Schema.Literal('DeleteSAMLProvider'),
          Version: Schema.Literal('2010-05-08'),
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
    '/#Action=DeleteSAMLProvider',
    describeRoute({
      operationId: 'POST_DeleteSAMLProvider',
      description:
        '<p>Deletes a SAML provider resource in IAM.</p> <p>Deleting the provider resource from IAM does not update any roles that reference the SAML provider resource\'s ARN as a principal in their trust policies. Any attempt to assume a role that references a non-existent provider resource ARN fails.</p> <note> <p> This operation requires <a href="https://docs.aws.amazon.com/general/latest/gr/signature-version-4.html">Signature Version 4</a>.</p> </note>',
      responses: {
        '200': { description: 'Success' },
        '480': {
          description: 'InvalidInputException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidInputExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'LimitExceededException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(LimitExceededExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'NoSuchEntityException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(NoSuchEntityExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ServiceFailureException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(ServiceFailureExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('DeleteSAMLProvider'),
          Version: Schema.Literal('2010-05-08'),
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
