import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  NoSuchOrganizationConfigRuleExceptionSchema,
  OrganizationAccessDeniedExceptionSchema,
  GetOrganizationCustomRulePolicyResponseSchema,
  GetOrganizationCustomRulePolicyRequestSchema,
} from '../components'

export const xAmzTargetStarlingDoveServiceGetOrganizationCustomRulePolicyHandler = new Hono().post(
  '/#X-Amz-Target=StarlingDoveService.GetOrganizationCustomRulePolicy',
  describeRoute({
    operationId: 'GetOrganizationCustomRulePolicy',
    description:
      'Returns the policy definition containing the logic for your organization Config Custom Policy rule.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(GetOrganizationCustomRulePolicyResponseSchema),
            ),
          },
        },
      },
      '480': {
        description: 'NoSuchOrganizationConfigRuleException',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(NoSuchOrganizationConfigRuleExceptionSchema),
            ),
          },
        },
      },
      '481': {
        description: 'OrganizationAccessDeniedException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(OrganizationAccessDeniedExceptionSchema)),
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
        'x-amz-target': Schema.Literal('StarlingDoveService.GetOrganizationCustomRulePolicy'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(GetOrganizationCustomRulePolicyRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
