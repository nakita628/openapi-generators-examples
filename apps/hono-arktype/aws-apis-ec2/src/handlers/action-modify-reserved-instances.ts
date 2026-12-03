import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ReservationIdSchema, StringSchema, InstanceTypeSchema, ScopeSchema } from '../components'

export const actionModifyReservedInstancesHandler = new Hono()
  .get(
    '/#Action=ModifyReservedInstances',
    sValidator(
      'query',
      type({
        ReservedInstancesId: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(ReservationIdSchema).and('unknown')).array(),
        ),
        'ClientToken?': 'string',
        ReservedInstancesConfigurationSetItemType: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              type({
                'AvailabilityZone?': type(StringSchema).and(
                  type('unknown').describe(
                    'The Availability Zone for the modified Reserved Instances.',
                  ),
                ),
                'InstanceCount?': type(
                  type('string').pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  }),
                ).and(
                  type('unknown').describe(
                    '<p>The number of modified Reserved Instances.</p> <note> <p>This is a required field for a request.</p> </note>',
                  ),
                ),
                'InstanceType?': type(InstanceTypeSchema).and(
                  type('unknown').describe(
                    'The instance type for the modified Reserved Instances.',
                  ),
                ),
                'Platform?': type(StringSchema).and(
                  type('unknown').describe(
                    'The network platform of the modified Reserved Instances, which is either EC2-Classic or EC2-VPC.',
                  ),
                ),
                'Scope?': type(ScopeSchema).and(
                  type('unknown').describe(
                    'Whether the Reserved Instance is applied to instances in a Region or instances in a specific Availability Zone.',
                  ),
                ),
              }).describe(
                'Describes the configuration settings for the modified Reserved Instances.',
              ),
            ).and('unknown'),
          ).array(),
        ),
        Action: "'ModifyReservedInstances'",
        Version: "'2016-11-15'",
      }),
    ),
    sValidator(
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
    '/#Action=ModifyReservedInstances',
    sValidator('query', type({ Action: "'ModifyReservedInstances'", Version: "'2016-11-15'" })),
    sValidator(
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
