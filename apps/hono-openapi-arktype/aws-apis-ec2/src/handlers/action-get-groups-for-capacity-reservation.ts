import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { GetGroupsForCapacityReservationResultSchema } from '../components'

export const actionGetGroupsForCapacityReservationHandler = new Hono()
  .get(
    '/#Action=GetGroupsForCapacityReservation',
    describeRoute({
      operationId: 'GET_GetGroupsForCapacityReservation',
      description: 'Lists the resource groups to which a Capacity Reservation has been added.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(GetGroupsForCapacityReservationResultSchema) },
          },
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
        Action: "'GetGroupsForCapacityReservation'",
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
    '/#Action=GetGroupsForCapacityReservation',
    describeRoute({
      operationId: 'POST_GetGroupsForCapacityReservation',
      description: 'Lists the resource groups to which a Capacity Reservation has been added.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(GetGroupsForCapacityReservationResultSchema) },
          },
        },
      },
    }),
    validator(
      'query',
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        Action: "'GetGroupsForCapacityReservation'",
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
