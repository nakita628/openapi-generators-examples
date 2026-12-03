import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { InputConvertEnergySchema } from '../components'

export const convertEnergyHandler = new Hono().post(
  '/ConvertEnergy',
  sValidator('json', InputConvertEnergySchema),
  (c) => { throw new Error('Not implemented') },
)
