import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  GetLogLevelsByResourceTypesResponseSchema,
  GetResourceLogLevelResponseSchema,
  PutResourceLogLevelResponseSchema,
  ResetAllResourceLogLevelsResponseSchema,
  ResetResourceLogLevelResponseSchema,
  UpdateLogLevelsByResourceTypesResponseSchema,
  WirelessDeviceLogOptionSchema,
  WirelessGatewayLogOptionSchema,
} from '../components'

const t = initTRPC.create()

export const logLevelsRouter = t.router({
  getLogLevels: t.procedure.output(GetLogLevelsByResourceTypesResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postLogLevels: t.procedure
    .input(
      type({
        'DefaultLogLevel?': type("'INFO' | 'ERROR' | 'DISABLED'").describe(
          'The log level for a log message. The log levels can be disabled, or set to <code>ERROR</code> to display less verbose logs containing only error information, or to <code>INFO</code> for more detailed logs.',
        ),
        'WirelessDeviceLogOptions?': type(WirelessDeviceLogOptionSchema)
          .array()
          .describe('The list of wireless device log options.'),
        'WirelessGatewayLogOptions?': type(WirelessGatewayLogOptionSchema)
          .array()
          .describe('The list of wireless gateway log options.'),
      }),
    )
    .output(UpdateLogLevelsByResourceTypesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteLogLevels: t.procedure.output(ResetAllResourceLogLevelsResponseSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getLogLevelsResourceIdentifierResourceType: t.procedure
    .input(
      type({
        ResourceIdentifier: type('string')
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe(
            'The identifier of the resource. For a Wireless Device, it is the wireless device ID. For a wireless gateway, it is the wireless gateway ID.',
          ),
        resourceType: 'string',
      }),
    )
    .output(GetResourceLogLevelResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putLogLevelsResourceIdentifierResourceType: t.procedure
    .input(
      type({
        ResourceIdentifier: type('string')
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe(
            'The identifier of the resource. For a Wireless Device, it is the wireless device ID. For a wireless gateway, it is the wireless gateway ID.',
          ),
        resourceType: 'string',
        LogLevel: type("'INFO' | 'ERROR' | 'DISABLED'").describe(
          'The log level for a log message. The log levels can be disabled, or set to <code>ERROR</code> to display less verbose logs containing only error information, or to <code>INFO</code> for more detailed logs.',
        ),
      }),
    )
    .output(PutResourceLogLevelResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteLogLevelsResourceIdentifierResourceType: t.procedure
    .input(
      type({
        ResourceIdentifier: type('string')
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe(
            'The identifier of the resource. For a Wireless Device, it is the wireless device ID. For a wireless gateway, it is the wireless gateway ID.',
          ),
        resourceType: 'string',
      }),
    )
    .output(ResetResourceLogLevelResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
