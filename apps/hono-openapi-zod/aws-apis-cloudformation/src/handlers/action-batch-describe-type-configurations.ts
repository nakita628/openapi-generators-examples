import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  CFNRegistryExceptionSchema,
  BatchDescribeTypeConfigurationsOutputSchema,
  TypeConfigurationIdentifierSchema,
  TypeConfigurationNotFoundExceptionSchema,
} from '../components'

export const actionBatchDescribeTypeConfigurationsHandler = new Hono()
  .get(
    '/#Action=BatchDescribeTypeConfigurations',
    describeRoute({
      operationId: 'GET_BatchDescribeTypeConfigurations',
      description:
        '<p>Returns configuration data for the specified CloudFormation extensions, from the CloudFormation registry for the account and Region.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/registry-register.html#registry-set-configuration">Configuring extensions at the account level</a> in the <i>CloudFormation User Guide</i>.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(BatchDescribeTypeConfigurationsOutputSchema) },
          },
        },
        '480': {
          description: 'TypeConfigurationNotFoundException',
          content: { 'text/xml': { schema: resolver(TypeConfigurationNotFoundExceptionSchema) } },
        },
        '481': {
          description: 'CFNRegistryException',
          content: { 'text/xml': { schema: resolver(CFNRegistryExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        TypeConfigurationIdentifiers: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(TypeConfigurationIdentifierSchema).min(1),
        ),
        Action: z.literal('BatchDescribeTypeConfigurations'),
        Version: z.literal('2010-05-15'),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=BatchDescribeTypeConfigurations',
    describeRoute({
      operationId: 'POST_BatchDescribeTypeConfigurations',
      description:
        '<p>Returns configuration data for the specified CloudFormation extensions, from the CloudFormation registry for the account and Region.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/registry-register.html#registry-set-configuration">Configuring extensions at the account level</a> in the <i>CloudFormation User Guide</i>.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(BatchDescribeTypeConfigurationsOutputSchema) },
          },
        },
        '480': {
          description: 'TypeConfigurationNotFoundException',
          content: { 'text/xml': { schema: resolver(TypeConfigurationNotFoundExceptionSchema) } },
        },
        '481': {
          description: 'CFNRegistryException',
          content: { 'text/xml': { schema: resolver(CFNRegistryExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        Action: z.literal('BatchDescribeTypeConfigurations'),
        Version: z.literal('2010-05-15'),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
