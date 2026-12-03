import { Hono } from 'hono'
import {
  getCargoGetRouteOriginDestinationFromDateProductCodeHandler,
  getCargoShipmentTrackingAWBPrefixAWBNumberHandler,
} from '../routes'

export const cargoHandler = new Hono()
  .get(
    '/cargo/getRoute/:origin-:destination/:fromDate/:productCode',
    getCargoGetRouteOriginDestinationFromDateProductCodeHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/cargo/shipmentTracking/:aWBPrefix-:aWBNumber',
    getCargoShipmentTrackingAWBPrefixAWBNumberHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
