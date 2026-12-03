import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  BaseExceptionSchema,
  InternalExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ValidationExceptionSchema,
  LimitExceededExceptionSchema,
  InvalidTypeExceptionSchema,
  UpdateServiceAccessPoliciesResponseSchema,
} from '../components'

export const actionUpdateServiceAccessPoliciesHandler = new Hono()
  .get(
    '/#Action=UpdateServiceAccessPolicies',
    describeRoute({
      operationId: 'GET_UpdateServiceAccessPolicies',
      description:
        'Configures the access rules that control access to the domain\'s document and search endpoints. For more information, see <a href="http://docs.aws.amazon.com/cloudsearch/latest/developerguide/configuring-access.html" target="_blank"> Configuring Access for an Amazon CloudSearch Domain</a>.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(UpdateServiceAccessPoliciesResponseSchema),
              ),
            },
          },
        },
        '480': {
          description: 'BaseException',
          content: {
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(BaseExceptionSchema)) },
          },
        },
        '481': {
          description: 'InternalException',
          content: {
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(InternalExceptionSchema)) },
          },
        },
        '482': {
          description: 'LimitExceededException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(LimitExceededExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ResourceNotFoundException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'InvalidTypeException',
          content: {
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(InvalidTypeExceptionSchema)) },
          },
        },
        '485': {
          description: 'ValidationException',
          content: {
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ValidationExceptionSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          DomainName: Schema.String.check(
            Schema.isPattern(/[a-z][a-z0-9\-]+/),
            Schema.makeFilter((input) => [...input].length >= 3, {
              expected: 'a string of at least 3 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 28, {
              expected: 'a string of at most 28 characters',
            }),
          ).annotate({
            description:
              'A string that represents the name of a domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
          }),
          AccessPolicies: Schema.String.annotate({
            description:
              'Access rules for a domain\'s document or search service endpoints. For more information, see <a href="http://docs.aws.amazon.com/cloudsearch/latest/developerguide/configuring-access.html" target="_blank">Configuring Access for a Search Domain</a> in the <i>Amazon CloudSearch Developer Guide</i>. The maximum size of a policy document is 100 KB.',
          }),
          Action: Schema.Literal('UpdateServiceAccessPolicies'),
          Version: Schema.Literal('2013-01-01'),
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
    '/#Action=UpdateServiceAccessPolicies',
    describeRoute({
      operationId: 'POST_UpdateServiceAccessPolicies',
      description:
        'Configures the access rules that control access to the domain\'s document and search endpoints. For more information, see <a href="http://docs.aws.amazon.com/cloudsearch/latest/developerguide/configuring-access.html" target="_blank"> Configuring Access for an Amazon CloudSearch Domain</a>.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(UpdateServiceAccessPoliciesResponseSchema),
              ),
            },
          },
        },
        '480': {
          description: 'BaseException',
          content: {
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(BaseExceptionSchema)) },
          },
        },
        '481': {
          description: 'InternalException',
          content: {
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(InternalExceptionSchema)) },
          },
        },
        '482': {
          description: 'LimitExceededException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(LimitExceededExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ResourceNotFoundException',
          content: {
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'InvalidTypeException',
          content: {
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(InvalidTypeExceptionSchema)) },
          },
        },
        '485': {
          description: 'ValidationException',
          content: {
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(ValidationExceptionSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('UpdateServiceAccessPolicies'),
          Version: Schema.Literal('2013-01-01'),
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
