import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InvalidParameterExceptionSchema,
  OrganizationNotFoundExceptionSchema,
  OrganizationStateExceptionSchema,
  ListMobileDeviceAccessRulesResponseSchema,
  ListMobileDeviceAccessRulesRequestSchema,
} from '../components'

export const xAmzTargetWorkMailServiceListMobileDeviceAccessRulesHandler = new Hono().post(
  '/#X-Amz-Target=WorkMailService.ListMobileDeviceAccessRules',
  describeRoute({
    operationId: 'ListMobileDeviceAccessRules',
    description: 'Lists the mobile device access rules for the specified WorkMail organization.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(ListMobileDeviceAccessRulesResponseSchema) },
        },
      },
      '480': {
        description: 'InvalidParameterException',
        content: { 'application/json': { schema: resolver(InvalidParameterExceptionSchema) } },
      },
      '481': {
        description: 'OrganizationNotFoundException',
        content: { 'application/json': { schema: resolver(OrganizationNotFoundExceptionSchema) } },
      },
      '482': {
        description: 'OrganizationStateException',
        content: { 'application/json': { schema: resolver(OrganizationStateExceptionSchema) } },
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
      'x-amz-target': v.literal('WorkMailService.ListMobileDeviceAccessRules'),
    }),
  ),
  validator('json', ListMobileDeviceAccessRulesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
