import { Hono } from 'hono'
import {
  getOccupantsAddressesOutputFormatHandler,
  getOccupantsNearOutputFormatHandler,
  getOccupantsNearestOutputFormatHandler,
  getOccupantsWithinOutputFormatHandler,
  getOccupantsOccupantIDOutputFormatHandler,
} from '../routes'

export const occupantsHandler = new Hono()
  .get(
    '/occupants/addresses.:outputFormat',
    getOccupantsAddressesOutputFormatHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/occupants/near.:outputFormat',
    getOccupantsNearOutputFormatHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/occupants/nearest.:outputFormat',
    getOccupantsNearestOutputFormatHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/occupants/within.:outputFormat',
    getOccupantsWithinOutputFormatHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/occupants/:occupantID.:outputFormat',
    getOccupantsOccupantIDOutputFormatHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
