import { Hono } from 'hono'
import {
  getMapsChrChromosomeMapKeyHandler,
  getMapsChrMapKeyHandler,
  getMapsSpeciesTypeKeyHandler,
} from '../routes'

export const mapsHandler = new Hono()
  .get(
    '/maps/chr/:chromosome/:mapKey',
    getMapsChrChromosomeMapKeyHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/maps/chr/:mapKey',
    getMapsChrMapKeyHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/maps/:speciesTypeKey',
    getMapsSpeciesTypeKeyHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
