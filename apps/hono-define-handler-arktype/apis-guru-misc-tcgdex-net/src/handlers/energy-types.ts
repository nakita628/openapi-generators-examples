import { Hono } from 'hono'
import { getEnergyTypesHandler, getEnergyTypesEnergyTypeHandler } from '../routes'

export const energyTypesHandler = new Hono()
  .get(
    '/energy-types',
    getEnergyTypesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/energy-types/:energy-type',
    getEnergyTypesEnergyTypeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
