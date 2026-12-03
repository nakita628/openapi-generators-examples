import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ReservationIdSchema,
  ReservedInstancesOfferingIdSchema,
  GetReservedInstancesExchangeQuoteResultSchema,
} from '../components'

export const actionGetReservedInstancesExchangeQuoteHandler = new Hono()
  .get(
    '/#Action=GetReservedInstancesExchangeQuote',
    describeRoute({
      operationId: 'GET_GetReservedInstancesExchangeQuote',
      description:
        'Returns a quote and exchange information for exchanging one or more specified Convertible Reserved Instances for a new Convertible Reserved Instance. If the exchange cannot be performed, the reason is returned in the response. Use <a>AcceptReservedInstancesExchangeQuote</a> to perform the exchange.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(GetReservedInstancesExchangeQuoteResultSchema) },
          },
        },
      },
    }),
    validator(
      'query',
      v.object({
        DryRun: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        ReservedInstanceId: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.intersect([ReservationIdSchema, v.any()])),
        ),
        TargetConfiguration: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.intersect([
                v.pipe(
                  v.object({
                    InstanceCount: v.optional(
                      v.intersect([
                        v.pipe(
                          v.string(),
                          v.regex(/^-?(?:0|[1-9]\d*)$/),
                          v.metadata({ type: 'integer' }),
                          v.transform((input) => Number(input)),
                          v.number(),
                          v.safeInteger(),
                        ),
                        v.pipe(
                          v.any(),
                          v.description(
                            'The number of instances the Convertible Reserved Instance offering can be applied to. This parameter is reserved and cannot be specified in a request',
                          ),
                        ),
                      ]),
                    ),
                    OfferingId: v.intersect([
                      ReservedInstancesOfferingIdSchema,
                      v.pipe(
                        v.any(),
                        v.description('The Convertible Reserved Instance offering ID.'),
                      ),
                    ]),
                  }),
                  v.description('Details about the target configuration.'),
                ),
                v.any(),
              ]),
            ),
          ),
        ),
        Action: v.literal('GetReservedInstancesExchangeQuote'),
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
    '/#Action=GetReservedInstancesExchangeQuote',
    describeRoute({
      operationId: 'POST_GetReservedInstancesExchangeQuote',
      description:
        'Returns a quote and exchange information for exchanging one or more specified Convertible Reserved Instances for a new Convertible Reserved Instance. If the exchange cannot be performed, the reason is returned in the response. Use <a>AcceptReservedInstancesExchangeQuote</a> to perform the exchange.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(GetReservedInstancesExchangeQuoteResultSchema) },
          },
        },
      },
    }),
    validator(
      'query',
      v.object({
        Action: v.literal('GetReservedInstancesExchangeQuote'),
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
