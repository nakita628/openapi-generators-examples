import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const cargoRouter = t.router({
  getCargoGetRouteOriginDestinationFromDateProductCode: t.procedure
    .input(
      type({
        origin: 'string',
        destination: 'string',
        fromDate: 'string',
        productCode: type.enumerated(
          'FAN',
          'FCO',
          'FCP',
          'FDG',
          'FTF',
          'FUN',
          'FWN',
          'YCO',
          'YCP',
          'YDG',
          'YNB',
          'YNZ',
          'YTF',
          'YUN',
          'ZXB',
          'ZXF',
          'ZXR',
        ),
      }),
    )
    .output(type({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCargoShipmentTrackingAWBPrefixAWBNumber: t.procedure
    .input(type({ aWBPrefix: 'string', aWBNumber: 'string' }))
    .output(type({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
