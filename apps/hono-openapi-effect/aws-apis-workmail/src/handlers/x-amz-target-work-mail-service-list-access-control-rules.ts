import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  OrganizationNotFoundExceptionSchema,
  OrganizationStateExceptionSchema,
  ListAccessControlRulesResponseSchema,
  ListAccessControlRulesRequestSchema,
} from '../components'

export const xAmzTargetWorkMailServiceListAccessControlRulesHandler = new Hono().post(
  '/#X-Amz-Target=WorkMailService.ListAccessControlRules',
  describeRoute({
    operationId: 'ListAccessControlRules',
    description: 'Lists the access control rules for the specified organization.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ListAccessControlRulesResponseSchema)),
          },
        },
      },
      '480': {
        description: 'OrganizationNotFoundException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(OrganizationNotFoundExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'OrganizationStateException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(OrganizationStateExceptionSchema)),
          },
        },
      },
    },
  }),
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
        'x-amz-target': Schema.Literal('WorkMailService.ListAccessControlRules'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(ListAccessControlRulesRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
