import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  OrganizationNotFoundExceptionSchema,
  OrganizationStateExceptionSchema,
  DescribeInboundDmarcSettingsResponseSchema,
  DescribeInboundDmarcSettingsRequestSchema,
} from '../components'

export const xAmzTargetWorkMailServiceDescribeInboundDmarcSettingsHandler = new Hono().post(
  '/#X-Amz-Target=WorkMailService.DescribeInboundDmarcSettings',
  describeRoute({
    operationId: 'DescribeInboundDmarcSettings',
    description: 'Lists the settings in a DMARC policy for a specified organization.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(DescribeInboundDmarcSettingsResponseSchema) },
        },
      },
      '480': {
        description: 'OrganizationNotFoundException',
        content: { 'application/json': { schema: resolver(OrganizationNotFoundExceptionSchema) } },
      },
      '481': {
        description: 'OrganizationStateException',
        content: { 'application/json': { schema: resolver(OrganizationStateExceptionSchema) } },
      },
    },
  }),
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
      'x-amz-target': z.literal('WorkMailService.DescribeInboundDmarcSettings'),
    }),
  ),
  validator('json', DescribeInboundDmarcSettingsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
