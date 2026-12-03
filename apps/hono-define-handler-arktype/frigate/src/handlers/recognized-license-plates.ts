import { Hono } from 'hono'
import { getRecognizedLicensePlatesHandler } from '../routes'

export const recognizedLicensePlatesHandler = new Hono().get(
  '/recognized_license_plates',
  getRecognizedLicensePlatesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
