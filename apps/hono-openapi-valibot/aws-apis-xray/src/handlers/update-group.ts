import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.partial(
      v.object({
        'x-amz-content-sha256': v.string(),
        'x-amz-date': v.string(),
        'x-amz-algorithm': v.string(),
        'x-amz-credential': v.string(),
        'x-amz-security-token': v.string(),
        'x-amz-signature': v.string(),
        'x-amz-signedheaders': v.string(),
      }),
    ),
  ),
  validator(
    'json',
    v.partial(
      v.object({
        GroupName: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32)),
          v.description('The case-sensitive name of the group.'),
        ),
        GroupARN: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(400)),
          v.description('The ARN that was generated upon creation.'),
        ),
        FilterExpression: v.pipe(
          v.string(),
          v.description(
            'The updated filter expression defining criteria by which to group traces.',
          ),
        ),
        InsightsConfiguration: v.pipe(
          v.partial(
            v.object({
              InsightsEnabled: v.intersect([
                NullableBooleanSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Set the InsightsEnabled value to true to enable insights or false to disable insights.',
                  ),
                ),
              ]),
              NotificationsEnabled: v.intersect([
                NullableBooleanSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Set the NotificationsEnabled value to true to enable insights notifications. Notifications can only be enabled on a group with InsightsEnabled set to true.',
                  ),
                ),
              ]),
            }),
          ),
          v.description('The structure containing configurations related to insights.'),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
