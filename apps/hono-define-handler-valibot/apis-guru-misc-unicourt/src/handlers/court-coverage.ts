import { Hono } from 'hono'
import { getCourtCoverageCourtIdHandler } from '../routes'

export const courtCoverageHandler = new Hono().get(
  '/courtCoverage/:courtId',
  getCourtCoverageCourtIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
)
