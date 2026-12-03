import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'
import { AlarmNameSchema } from '../components'

export const actionDisableAlarmActionsHandler = new Hono()
  .get(
    '/#Action=DisableAlarmActions',
    describeRoute({
      operationId: 'GET_DisableAlarmActions',
      description:
        "Disables the actions for the specified alarms. When an alarm's actions are disabled, the alarm actions do not execute when the alarm state changes.",
      responses: { '200': { description: 'Success' } },
    }),
    validator(
      'query',
      type({
        AlarmNames: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(AlarmNameSchema).array()).and(type('unknown[] <= 100')),
        ),
        Action: "'DisableAlarmActions'",
        Version: "'2010-08-01'",
      }),
    ),
    validator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=DisableAlarmActions',
    describeRoute({
      operationId: 'POST_DisableAlarmActions',
      description:
        "Disables the actions for the specified alarms. When an alarm's actions are disabled, the alarm actions do not execute when the alarm state changes.",
      responses: { '200': { description: 'Success' } },
    }),
    validator('query', type({ Action: "'DisableAlarmActions'", Version: "'2010-08-01'" })),
    validator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
