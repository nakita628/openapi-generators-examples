import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.object({
        CapacityReservationId: v.string(),
        NextToken: v.optional(v.string()),
        MaxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(1000),
          ),
        ),
        DryRun: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        Action: v.literal('GetGroupsForCapacityReservation'),
        Version: v.literal('2016-11-15'),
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
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        Action: v.literal('GetGroupsForCapacityReservation'),
        Version: v.literal('2016-11-15'),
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
