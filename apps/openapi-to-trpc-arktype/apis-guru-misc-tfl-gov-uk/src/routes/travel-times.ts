import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { SystemObjectSchema } from '../components'

const t = initTRPC.create()

export const TravelTimesRouter = t.router({
  getTravelTimesCompareOverlayZMapcenterMapCenterLatMapCenterLonPinlocationPinLatPinLonDimensionsWidthHeight:
    t.procedure
      .input(
        type({
          z: 'number.integer >= -2147483648 & number.integer <= 2147483647',
          pinLat: 'number',
          pinLon: 'number',
          mapCenterLat: 'number',
          mapCenterLon: 'number',
          scenarioTitle: 'string',
          timeOfDayId: 'string',
          modeId: 'string',
          width: 'number.integer >= -2147483648 & number.integer <= 2147483647',
          height: 'number.integer >= -2147483648 & number.integer <= 2147483647',
          direction: "'Average' | 'From' | 'To'",
          travelTimeInterval: 'number.integer >= -2147483648 & number.integer <= 2147483647',
          compareType: 'string',
          compareValue: 'string',
        }),
      )
      .output(SystemObjectSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getTravelTimesOverlayZMapcenterMapCenterLatMapCenterLonPinlocationPinLatPinLonDimensionsWidthHeight:
    t.procedure
      .input(
        type({
          z: 'number.integer >= -2147483648 & number.integer <= 2147483647',
          pinLat: 'number',
          pinLon: 'number',
          mapCenterLat: 'number',
          mapCenterLon: 'number',
          scenarioTitle: 'string',
          timeOfDayId: 'string',
          modeId: 'string',
          width: 'number.integer >= -2147483648 & number.integer <= 2147483647',
          height: 'number.integer >= -2147483648 & number.integer <= 2147483647',
          direction: "'Average' | 'From' | 'To'",
          travelTimeInterval: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        }),
      )
      .output(SystemObjectSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
})
