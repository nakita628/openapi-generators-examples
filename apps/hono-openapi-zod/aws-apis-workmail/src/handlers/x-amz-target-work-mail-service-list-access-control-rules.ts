import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  OrganizationNotFoundExceptionSchema,
  OrganizationStateExceptionSchema,
  ListAccessControlRulesResponseSchema,
  ListAccessControlRulesRequestSchema,
} from '../components'

export const xAmzTargetWorkMailServiceListAccessControlRulesHandler = new Hono().post(
  '/#X-Amz-Target=WorkMailService.ListAccessControlRules',
  describeRoute({
    operationId: 'ListAccessControlRules',
    description: 'Lists the access control rules for the specified organization.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListAccessControlRulesResponseSchema) } },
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
      'x-amz-target': z.literal('WorkMailService.ListAccessControlRules'),
    }),
  ),
  validator('json', ListAccessControlRulesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
