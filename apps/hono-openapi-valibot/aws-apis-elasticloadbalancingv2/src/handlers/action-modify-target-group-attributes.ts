import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.object({
        TargetGroupArn: v.string(),
        Attributes: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(TargetGroupAttributeSchema),
        ),
        Action: v.literal('ModifyTargetGroupAttributes'),
        Version: v.literal('2015-12-01'),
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
      v.object({
        Action: v.literal('ModifyTargetGroupAttributes'),
        Version: v.literal('2015-12-01'),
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
