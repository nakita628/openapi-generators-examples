import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    validator('query', type({ 'Limit?': 'string', 'NextToken?': 'string' })),
    validator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'StarlingDoveService.GetConformancePackComplianceDetails'",
      }),
    ),
    validator('json', GetConformancePackComplianceDetailsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
