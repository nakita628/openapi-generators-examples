import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { GetCapacityReservationUsageResultSchema } from '../components'

export const actionGetCapacityReservationUsageHandler = new Hono()
  .get(
    '/#Action=GetCapacityReservationUsage',
    describeRoute({
      operationId: 'GET_GetCapacityReservationUsage',
      description:
        "Gets usage information about a Capacity Reservation. If the Capacity Reservation is shared, it shows usage information for the Capacity Reservation owner and each Amazon Web Services account that is currently using the shared capacity. If the Capacity Reservation is not shared, it shows only the Capacity Reservation owner's usage.",
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(GetCapacityReservationUsageResultSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        CapacityReservationId: 'string',
        'NextToken?': 'string',
        'MaxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
        'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        Action: "'GetCapacityReservationUsage'",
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
    '/#Action=GetCapacityReservationUsage',
    describeRoute({
      operationId: 'POST_GetCapacityReservationUsage',
      description:
        "Gets usage information about a Capacity Reservation. If the Capacity Reservation is shared, it shows usage information for the Capacity Reservation owner and each Amazon Web Services account that is currently using the shared capacity. If the Capacity Reservation is not shared, it shows only the Capacity Reservation owner's usage.",
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(GetCapacityReservationUsageResultSchema) } },
        },
      },
    }),
    validator('query', type({ Action: "'GetCapacityReservationUsage'", Version: "'2016-11-15'" })),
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
