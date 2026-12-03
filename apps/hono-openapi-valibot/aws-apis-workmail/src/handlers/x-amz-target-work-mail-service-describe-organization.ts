import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InvalidParameterExceptionSchema,
  OrganizationNotFoundExceptionSchema,
  DescribeOrganizationResponseSchema,
  DescribeOrganizationRequestSchema,
} from '../components'

export const xAmzTargetWorkMailServiceDescribeOrganizationHandler = new Hono().post(
  '/#X-Amz-Target=WorkMailService.DescribeOrganization',
  describeRoute({
    operationId: 'DescribeOrganization',
    description:
      'Provides more information regarding a given organization based on its identifier.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DescribeOrganizationResponseSchema) } },
      },
      '480': {
        description: 'InvalidParameterException',
        content: { 'application/json': { schema: resolver(InvalidParameterExceptionSchema) } },
      },
      '481': {
        description: 'OrganizationNotFoundException',
        content: { 'application/json': { schema: resolver(OrganizationNotFoundExceptionSchema) } },
      },
    },
  }),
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
      'x-amz-target': v.literal('WorkMailService.DescribeOrganization'),
    }),
  ),
  validator('json', DescribeOrganizationRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
