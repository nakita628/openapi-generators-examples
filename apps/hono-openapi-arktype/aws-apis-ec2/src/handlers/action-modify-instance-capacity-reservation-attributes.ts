import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ModifyInstanceCapacityReservationAttributesResultSchema,
  CapacityReservationPreferenceSchema,
  CapacityReservationTargetSchema,
} from '../components'

export const actionModifyInstanceCapacityReservationAttributesHandler = new Hono()
  .get(
    '/#Action=ModifyInstanceCapacityReservationAttributes',
    describeRoute({
      operationId: 'GET_ModifyInstanceCapacityReservationAttributes',
      description:
        'Modifies the Capacity Reservation settings for a stopped instance. Use this action to configure an instance to target a specific Capacity Reservation, run in any <code>open</code> Capacity Reservation with matching attributes, or run On-Demand Instance capacity.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(ModifyInstanceCapacityReservationAttributesResultSchema),
            },
          },
        },
      },
    }),
    validator(
      'query',
      type({
        InstanceId: 'string',
        CapacityReservationSpecification: type({
          'CapacityReservationPreference?': type(CapacityReservationPreferenceSchema).and(
            type('unknown').describe(
              "<p>Indicates the instance's Capacity Reservation preferences. Possible preferences include:</p> <ul> <li> <p> <code>open</code> - The instance can run in any <code>open</code> Capacity Reservation that has matching attributes (instance type, platform, Availability Zone).</p> </li> <li> <p> <code>none</code> - The instance avoids running in a Capacity Reservation even if one is available. The instance runs as an On-Demand Instance.</p> </li> </ul>",
            ),
          ),
          'CapacityReservationTarget?': type(CapacityReservationTargetSchema).and(
            type('unknown').describe(
              'Information about the target Capacity Reservation or Capacity Reservation group.',
            ),
          ),
        }).describe(
          "<p>Describes an instance's Capacity Reservation targeting option. You can specify only one parameter at a time. If you specify <code>CapacityReservationPreference</code> and <code>CapacityReservationTarget</code>, the request fails.</p> <p>Use the <code>CapacityReservationPreference</code> parameter to configure the instance to run as an On-Demand Instance or to run in any <code>open</code> Capacity Reservation that has matching attributes (instance type, platform, Availability Zone). Use the <code>CapacityReservationTarget</code> parameter to explicitly target a specific Capacity Reservation or a Capacity Reservation group.</p>",
        ),
        'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        Action: "'ModifyInstanceCapacityReservationAttributes'",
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
    '/#Action=ModifyInstanceCapacityReservationAttributes',
    describeRoute({
      operationId: 'POST_ModifyInstanceCapacityReservationAttributes',
      description:
        'Modifies the Capacity Reservation settings for a stopped instance. Use this action to configure an instance to target a specific Capacity Reservation, run in any <code>open</code> Capacity Reservation with matching attributes, or run On-Demand Instance capacity.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(ModifyInstanceCapacityReservationAttributesResultSchema),
            },
          },
        },
      },
    }),
    validator(
      'query',
      type({ Action: "'ModifyInstanceCapacityReservationAttributes'", Version: "'2016-11-15'" }),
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
