import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InvalidParameterValueExceptionSchema,
  NoSuchConformancePackExceptionSchema,
  InvalidLimitExceptionSchema,
  InvalidNextTokenExceptionSchema,
  NoSuchConfigRuleInConformancePackExceptionSchema,
  GetConformancePackComplianceDetailsResponseSchema,
  GetConformancePackComplianceDetailsRequestSchema,
} from '../components'

export const xAmzTargetStarlingDoveServiceGetConformancePackComplianceDetailsHandler =
  new Hono().post(
    '/#X-Amz-Target=StarlingDoveService.GetConformancePackComplianceDetails',
    describeRoute({
      operationId: 'GetConformancePackComplianceDetails',
      description:
        'Returns compliance details of a conformance pack for all Amazon Web Services resources that are monitered by conformance pack.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(GetConformancePackComplianceDetailsResponseSchema),
            },
          },
        },
        '480': {
          description: 'InvalidLimitException',
          content: { 'application/json': { schema: resolver(InvalidLimitExceptionSchema) } },
        },
        '481': {
          description: 'InvalidNextTokenException',
          content: { 'application/json': { schema: resolver(InvalidNextTokenExceptionSchema) } },
        },
        '482': {
          description: 'NoSuchConformancePackException',
          content: {
            'application/json': { schema: resolver(NoSuchConformancePackExceptionSchema) },
          },
        },
        '483': {
          description: 'NoSuchConfigRuleInConformancePackException',
          content: {
            'application/json': {
              schema: resolver(NoSuchConfigRuleInConformancePackExceptionSchema),
            },
          },
        },
        '484': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': { schema: resolver(InvalidParameterValueExceptionSchema) },
          },
        },
      },
    }),
    validator('query', v.partial(v.object({ Limit: v.string(), NextToken: v.string() }))),
    validator(
      'header',
      v.object({
        'x-amz-content-sha256': v.optional(v.string()),
        'x-amz-date': v.optional(v.string()),
        'x-amz-algorithm': v.optional(v.string()),
        'x-amz-credential': v.optional(v.string()),
        'x-amz-security-token': v.optional(v.string()),
        'x-amz-signature': v.optional(v.string()),
        'x-amz-signedheaders': v.optional(v.string()),
        'x-amz-target': v.literal('StarlingDoveService.GetConformancePackComplianceDetails'),
      }),
    ),
    validator('json', GetConformancePackComplianceDetailsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
