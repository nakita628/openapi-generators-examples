import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'
import { AlarmNameSchema } from '../components'

export const actionEnableAlarmActionsHandler = new Hono()
  .get(
    '/#Action=EnableAlarmActions',
    describeRoute({
      operationId: 'GET_EnableAlarmActions',
      description: 'Enables the actions for the specified alarms.',
      responses: { '200': { description: 'Success' } },
    }),
    validator(
      'query',
      v.object({
        AlarmNames: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(AlarmNameSchema),
          v.maxLength(100),
        ),
        Action: v.literal('EnableAlarmActions'),
        Version: v.literal('2010-08-01'),
      }),
    ),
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=EnableAlarmActions',
    describeRoute({
      operationId: 'POST_EnableAlarmActions',
      description: 'Enables the actions for the specified alarms.',
      responses: { '200': { description: 'Success' } },
    }),
    validator(
      'query',
      v.object({ Action: v.literal('EnableAlarmActions'), Version: v.literal('2010-08-01') }),
    ),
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
    (c) => { throw new Error('Not implemented') },
  )
