import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  GetPositionConfigurationResponseSchema,
  ListPositionConfigurationsResponseSchema,
  PutPositionConfigurationResponseSchema,
  SemtechGnssConfigurationSchema,
} from '../components'

const t = initTRPC.create()

export const positionConfigurationsRouter = t.router({
  getPositionConfigurationsResourceIdentifierResourceType: t.procedure
    .input(
      type({
        ResourceIdentifier: type('string').and(
          /[a-fA-F0-9]{8}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{12}/,
        ),
        resourceType: "'WirelessDevice' | 'WirelessGateway'",
      }),
    )
    .output(GetPositionConfigurationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPositionConfigurationsResourceIdentifierResourceType: t.procedure
    .input(
      type({
        ResourceIdentifier: type('string').and(
          /[a-fA-F0-9]{8}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{12}/,
        ),
        resourceType: "'WirelessDevice' | 'WirelessGateway'",
        'Solvers?': type({
          'SemtechGnss?': type(SemtechGnssConfigurationSchema).and(
            type('unknown').describe('The Semtech GNSS solver configuration object.'),
          ),
        }).describe('The wrapper for position solver configurations.'),
        'Destination?': type('string')
          .and(/[a-zA-Z0-9-_]+/)
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe(
            "The position data destination that describes the AWS IoT rule that processes the device's position data for use by AWS IoT Core for LoRaWAN.",
          ),
      }),
    )
    .output(PutPositionConfigurationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPositionConfigurations: t.procedure
    .input(
      type({
        'resourceType?': "'WirelessDevice' | 'WirelessGateway'",
        'maxResults?': type('number.integer >= 0 & number.integer <= 250').describe(
          'The maximum number of results to return in this operation.',
        ),
        'nextToken?': type('string').narrow(
          (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
        ),
        'MaxResults?': 'string',
        'NextToken?': 'string',
      }),
    )
    .output(ListPositionConfigurationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
