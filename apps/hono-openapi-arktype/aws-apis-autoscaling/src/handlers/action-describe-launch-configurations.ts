import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ResourceContentionFaultSchema,
  XmlStringMaxLen255Schema,
  InvalidNextTokenSchema,
  LaunchConfigurationsTypeSchema,
} from '../components'

export const actionDescribeLaunchConfigurationsHandler = new Hono()
  .get(
    '/#Action=DescribeLaunchConfigurations',
    describeRoute({
      operationId: 'GET_DescribeLaunchConfigurations',
      description: 'Gets information about the launch configurations in the account and Region.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(LaunchConfigurationsTypeSchema) } },
        },
        '480': {
          description: 'InvalidNextToken',
          content: { 'text/xml': { schema: resolver(InvalidNextTokenSchema) } },
        },
        '481': {
          description: 'ResourceContentionFault',
          content: { 'text/xml': { schema: resolver(ResourceContentionFaultSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        'LaunchConfigurationNames?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(XmlStringMaxLen255Schema).array(),
        ),
        'NextToken?': 'string',
        'MaxRecords?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        Action: "'DescribeLaunchConfigurations'",
        Version: "'2011-01-01'",
      }),
    ),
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=DescribeLaunchConfigurations',
    describeRoute({
      operationId: 'POST_DescribeLaunchConfigurations',
      description: 'Gets information about the launch configurations in the account and Region.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(LaunchConfigurationsTypeSchema) } },
        },
        '480': {
          description: 'InvalidNextToken',
          content: { 'text/xml': { schema: resolver(InvalidNextTokenSchema) } },
        },
        '481': {
          description: 'ResourceContentionFault',
          content: { 'text/xml': { schema: resolver(ResourceContentionFaultSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        'MaxRecords?': 'string',
        'NextToken?': 'string',
        Action: "'DescribeLaunchConfigurations'",
        Version: "'2011-01-01'",
      }),
    ),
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
