import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ReservationIdSchema, ReservedInstancesOfferingIdSchema } from '../components'

export const actionAcceptReservedInstancesExchangeQuoteHandler = new Hono()
  .get(
    '/#Action=AcceptReservedInstancesExchangeQuote',
    sValidator(
      'query',
      type({
        'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        ReservedInstanceId: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(ReservationIdSchema).and('unknown')).array(),
        ),
        'TargetConfiguration?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              type({
                'InstanceCount?': type(
                  type('string').pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  }),
                ).and(
                  type('unknown').describe(
                    'The number of instances the Convertible Reserved Instance offering can be applied to. This parameter is reserved and cannot be specified in a request',
                  ),
                ),
                OfferingId: type(ReservedInstancesOfferingIdSchema).and(
                  type('unknown').describe('The Convertible Reserved Instance offering ID.'),
                ),
              }).describe('Details about the target configuration.'),
            ).and('unknown'),
          ).array(),
        ),
        Action: "'AcceptReservedInstancesExchangeQuote'",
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
    '/#Action=AcceptReservedInstancesExchangeQuote',
    sValidator(
      'query',
      type({ Action: "'AcceptReservedInstancesExchangeQuote'", Version: "'2016-11-15'" }),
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
