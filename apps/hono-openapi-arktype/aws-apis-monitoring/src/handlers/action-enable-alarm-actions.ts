import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      type({
        AlarmNames: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(AlarmNameSchema).array()).and(type('unknown[] <= 100')),
        ),
        Action: "'EnableAlarmActions'",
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
    '/#Action=EnableAlarmActions',
    describeRoute({
      operationId: 'POST_EnableAlarmActions',
      description: 'Enables the actions for the specified alarms.',
      responses: { '200': { description: 'Success' } },
    }),
    validator('query', type({ Action: "'EnableAlarmActions'", Version: "'2010-08-01'" })),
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
