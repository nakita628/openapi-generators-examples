import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ResourceInUseExceptionSchema,
  DeleteConformancePackRequestSchema,
  NoSuchConformancePackExceptionSchema,
} from '../components'

export const xAmzTargetStarlingDoveServiceDeleteConformancePackHandler = new Hono().post(
  '/#X-Amz-Target=StarlingDoveService.DeleteConformancePack',
  describeRoute({
    operationId: 'DeleteConformancePack',
    description:
      '<p>Deletes the specified conformance pack and all the Config rules, remediation actions, and all evaluation results within that conformance pack.</p> <p>Config sets the conformance pack to <code>DELETE_IN_PROGRESS</code> until the deletion is complete. You cannot update a conformance pack while it is in this state.</p>',
    responses: {
      '200': { description: 'Success' },
      '480': {
        description: 'NoSuchConformancePackException',
        content: { 'application/json': { schema: resolver(NoSuchConformancePackExceptionSchema) } },
      },
      '481': {
        description: 'ResourceInUseException',
        content: { 'application/json': { schema: resolver(ResourceInUseExceptionSchema) } },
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
      'x-amz-target': v.literal('StarlingDoveService.DeleteConformancePack'),
    }),
  ),
  validator('json', DeleteConformancePackRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
