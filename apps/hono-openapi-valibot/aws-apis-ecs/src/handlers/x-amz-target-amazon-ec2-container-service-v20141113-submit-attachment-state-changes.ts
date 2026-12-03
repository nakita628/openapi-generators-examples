import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ServerExceptionSchema,
  ClientExceptionSchema,
  InvalidParameterExceptionSchema,
  AccessDeniedExceptionSchema,
  SubmitAttachmentStateChangesResponseSchema,
  SubmitAttachmentStateChangesRequestSchema,
} from '../components'

export const xAmzTargetAmazonEc2ContainerServiceV20141113SubmitAttachmentStateChangesHandler =
  new Hono().post(
    '/#X-Amz-Target=AmazonEC2ContainerServiceV20141113.SubmitAttachmentStateChanges',
    describeRoute({
      operationId: 'SubmitAttachmentStateChanges',
      description:
        '<note> <p>This action is only used by the Amazon ECS agent, and it is not intended for use outside of the agent.</p> </note> <p>Sent to acknowledge that an attachment changed states.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(SubmitAttachmentStateChangesResponseSchema) },
          },
        },
        '480': {
          description: 'ServerException',
          content: { 'application/json': { schema: resolver(ServerExceptionSchema) } },
        },
        '481': {
          description: 'ClientException',
          content: { 'application/json': { schema: resolver(ClientExceptionSchema) } },
        },
        '482': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '483': {
          description: 'InvalidParameterException',
          content: { 'application/json': { schema: resolver(InvalidParameterExceptionSchema) } },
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
        'x-amz-target': v.literal(
          'AmazonEC2ContainerServiceV20141113.SubmitAttachmentStateChanges',
        ),
      }),
    ),
    validator('json', SubmitAttachmentStateChangesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
