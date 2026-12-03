import { Hono } from 'hono'
import { postConvertEnergyHandler } from '../routes'

export const convertEnergyHandler = new Hono().post(
  '/ConvertEnergy',
  postConvertEnergyHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
