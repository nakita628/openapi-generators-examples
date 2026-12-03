import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  TargetGroupNotFoundExceptionSchema,
  InvalidConfigurationRequestExceptionSchema,
  ModifyTargetGroupAttributesOutputSchema,
  TargetGroupAttributeSchema,
} from '../components'

export const actionModifyTargetGroupAttributesHandler = new Hono()
  .get(
    '/#Action=ModifyTargetGroupAttributes',
    describeRoute({
      operationId: 'GET_ModifyTargetGroupAttributes',
      description: 'Modifies the specified attributes of the specified target group.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(ModifyTargetGroupAttributesOutputSchema) } },
        },
        '480': {
          description: 'TargetGroupNotFoundException',
          content: { 'text/xml': { schema: resolver(TargetGroupNotFoundExceptionSchema) } },
        },
        '481': {
          description: 'InvalidConfigurationRequestException',
          content: { 'text/xml': { schema: resolver(InvalidConfigurationRequestExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        TargetGroupArn: z.string(),
        Attributes: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(TargetGroupAttributeSchema),
        ),
        Action: z.literal('ModifyTargetGroupAttributes'),
        Version: z.literal('2015-12-01'),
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
    '/#Action=ModifyTargetGroupAttributes',
    describeRoute({
      operationId: 'POST_ModifyTargetGroupAttributes',
      description: 'Modifies the specified attributes of the specified target group.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(ModifyTargetGroupAttributesOutputSchema) } },
        },
        '480': {
          description: 'TargetGroupNotFoundException',
          content: { 'text/xml': { schema: resolver(TargetGroupNotFoundExceptionSchema) } },
        },
        '481': {
          description: 'InvalidConfigurationRequestException',
          content: { 'text/xml': { schema: resolver(InvalidConfigurationRequestExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        Action: z.literal('ModifyTargetGroupAttributes'),
        Version: z.literal('2015-12-01'),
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
