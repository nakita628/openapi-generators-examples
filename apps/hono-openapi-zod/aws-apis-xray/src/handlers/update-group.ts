import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InvalidRequestExceptionSchema,
  ThrottledExceptionSchema,
  NullableBooleanSchema,
  UpdateGroupResultSchema,
} from '../components'

export const updateGroupHandler = new Hono().post(
  '/UpdateGroup',
  describeRoute({
    operationId: 'UpdateGroup',
    description: 'Updates a group resource.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(UpdateGroupResultSchema) } },
      },
      '480': {
        description: 'InvalidRequestException',
        content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
      },
      '481': {
        description: 'ThrottledException',
        content: { 'application/json': { schema: resolver(ThrottledExceptionSchema) } },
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
    }),
  ),
  validator(
    'json',
    z.object({
      GroupName: z
        .string()
        .min(1)
        .max(32)
        .meta({ description: 'The case-sensitive name of the group.' })
        .exactOptional(),
      GroupARN: z
        .string()
        .min(1)
        .max(400)
        .meta({ description: 'The ARN that was generated upon creation.' })
        .exactOptional(),
      FilterExpression: z
        .string()
        .meta({
          description: 'The updated filter expression defining criteria by which to group traces.',
        })
        .exactOptional(),
      InsightsConfiguration: z
        .object({
          InsightsEnabled: z
            .intersection(
              NullableBooleanSchema,
              z
                .any()
                .meta({
                  description:
                    'Set the InsightsEnabled value to true to enable insights or false to disable insights.',
                }),
            )
            .exactOptional(),
          NotificationsEnabled: z
            .intersection(
              NullableBooleanSchema,
              z
                .any()
                .meta({
                  description:
                    'Set the NotificationsEnabled value to true to enable insights notifications. Notifications can only be enabled on a group with InsightsEnabled set to true.',
                }),
            )
            .exactOptional(),
        })
        .meta({ description: 'The structure containing configurations related to insights.' })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
