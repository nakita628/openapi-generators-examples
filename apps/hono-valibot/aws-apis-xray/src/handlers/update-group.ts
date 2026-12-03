import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { NullableBooleanSchema } from '../components'

export const updateGroupHandler = new Hono().post(
  '/UpdateGroup',
  sValidator(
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
  sValidator(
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
