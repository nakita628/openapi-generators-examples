import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AmazonSSM.UpdatePatchBaseline'),
    }),
  ),
  validator('json', UpdatePatchBaselineRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
