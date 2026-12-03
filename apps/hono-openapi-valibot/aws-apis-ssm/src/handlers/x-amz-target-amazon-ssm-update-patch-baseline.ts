import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InternalServerErrorSchema,
  DoesNotExistExceptionSchema,
  UpdatePatchBaselineResultSchema,
  UpdatePatchBaselineRequestSchema,
} from '../components'

export const xAmzTargetAmazonSsmUpdatePatchBaselineHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.UpdatePatchBaseline',
  describeRoute({
    operationId: 'UpdatePatchBaseline',
    description:
      '<p>Modifies an existing patch baseline. Fields not specified in the request are left unchanged.</p> <note> <p>For information about valid key-value pairs in <code>PatchFilters</code> for each supported operating system type, see <a>PatchFilter</a>.</p> </note>',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(UpdatePatchBaselineResultSchema) } },
      },
      '480': {
        description: 'DoesNotExistException',
        content: { 'application/json': { schema: resolver(DoesNotExistExceptionSchema) } },
      },
      '481': {
        description: 'InternalServerError',
        content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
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
      'x-amz-target': v.literal('AmazonSSM.UpdatePatchBaseline'),
    }),
  ),
  validator('json', UpdatePatchBaselineRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
