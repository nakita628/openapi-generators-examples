import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InvalidResourceIdSchema,
  InternalServerErrorSchema,
  DoesNotExistExceptionSchema,
  RegisterDefaultPatchBaselineResultSchema,
  RegisterDefaultPatchBaselineRequestSchema,
} from '../components'

export const xAmzTargetAmazonSsmRegisterDefaultPatchBaselineHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.RegisterDefaultPatchBaseline',
  describeRoute({
    operationId: 'RegisterDefaultPatchBaseline',
    description:
      '<p>Defines the default patch baseline for the relevant operating system.</p> <p>To reset the Amazon Web Services-predefined patch baseline as the default, specify the full patch baseline Amazon Resource Name (ARN) as the baseline ID value. For example, for CentOS, specify <code>arn:aws:ssm:us-east-2:733109147000:patchbaseline/pb-0574b43a65ea646ed</code> instead of <code>pb-0574b43a65ea646ed</code>.</p>',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(RegisterDefaultPatchBaselineResultSchema) },
        },
      },
      '480': {
        description: 'InvalidResourceId',
        content: { 'application/json': { schema: resolver(InvalidResourceIdSchema) } },
      },
      '481': {
        description: 'DoesNotExistException',
        content: { 'application/json': { schema: resolver(DoesNotExistExceptionSchema) } },
      },
      '482': {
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
      'x-amz-target': v.literal('AmazonSSM.RegisterDefaultPatchBaseline'),
    }),
  ),
  validator('json', RegisterDefaultPatchBaselineRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
