import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InvalidParameterValueExceptionSchema,
  MissingRequiredParameterExceptionSchema,
  InvalidNextTokenSchema,
  ListManagedInsightRulesOutputSchema,
} from '../components'

export const actionListManagedInsightRulesHandler = new Hono()
  .get(
    '/#Action=ListManagedInsightRules',
    describeRoute({
      operationId: 'GET_ListManagedInsightRules',
      description:
        ' Returns a list that contains the number of managed Contributor Insights rules in your account. ',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(ListManagedInsightRulesOutputSchema) } },
        },
        '480': {
          description: 'InvalidParameterValueException',
          content: { 'text/xml': { schema: resolver(InvalidParameterValueExceptionSchema) } },
        },
        '481': {
          description: 'MissingRequiredParameterException',
          content: { 'text/xml': { schema: resolver(MissingRequiredParameterExceptionSchema) } },
        },
        '482': {
          description: 'InvalidNextToken',
          content: { 'text/xml': { schema: resolver(InvalidNextTokenSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({
        ResourceARN: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
        NextToken: v.optional(v.string()),
        MaxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(500),
          ),
        ),
        Action: v.literal('ListManagedInsightRules'),
        Version: v.literal('2010-08-01'),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=ListManagedInsightRules',
    describeRoute({
      operationId: 'POST_ListManagedInsightRules',
      description:
        ' Returns a list that contains the number of managed Contributor Insights rules in your account. ',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(ListManagedInsightRulesOutputSchema) } },
        },
        '480': {
          description: 'InvalidParameterValueException',
          content: { 'text/xml': { schema: resolver(InvalidParameterValueExceptionSchema) } },
        },
        '481': {
          description: 'MissingRequiredParameterException',
          content: { 'text/xml': { schema: resolver(MissingRequiredParameterExceptionSchema) } },
        },
        '482': {
          description: 'InvalidNextToken',
          content: { 'text/xml': { schema: resolver(InvalidNextTokenSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        Action: v.literal('ListManagedInsightRules'),
        Version: v.literal('2010-08-01'),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
