import { Hono } from 'hono'
import { getRegulationMarksHandler, getRegulationMarksRegulationMarkHandler } from '../routes'

export const regulationMarksHandler = new Hono()
  .get(
    '/regulation-marks',
    getRegulationMarksHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/regulation-marks/:regulation-mark',
    getRegulationMarksRegulationMarkHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
