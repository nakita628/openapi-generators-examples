import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { ReservationIdSchema, DeleteQueuedReservedInstancesResultSchema } from '../components'

export const actionDeleteQueuedReservedInstancesHandler = new Hono()
  .get(
    '/#Action=DeleteQueuedReservedInstances',
    describeRoute({
      operationId: 'GET_DeleteQueuedReservedInstances',
      description: 'Deletes the queued purchases for the specified Reserved Instances.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(DeleteQueuedReservedInstancesResultSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        ReservedInstancesId: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(type(ReservationIdSchema).and('unknown')).array()).and(
            type('1 <= unknown[] <= 100'),
          ),
        ),
        Action: "'DeleteQueuedReservedInstances'",
        Version: "'2016-11-15'",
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
    '/#Action=DeleteQueuedReservedInstances',
    describeRoute({
      operationId: 'POST_DeleteQueuedReservedInstances',
      description: 'Deletes the queued purchases for the specified Reserved Instances.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(DeleteQueuedReservedInstancesResultSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({ Action: "'DeleteQueuedReservedInstances'", Version: "'2016-11-15'" }),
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
