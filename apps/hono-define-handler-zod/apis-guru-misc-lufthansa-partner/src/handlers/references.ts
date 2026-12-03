import { Hono } from 'hono'
import { getReferencesSeatdetailsAircraftCodeCabinCodeHandler } from '../routes'

export const referencesHandler = new Hono().get(
  '/references/seatdetails/:aircraftCode/:cabinCode',
  getReferencesSeatdetailsAircraftCodeCabinCodeHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
)
