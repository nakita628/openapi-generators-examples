import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { InputConvertEnergySchema } from '../components'

export const convertEnergyHandler = new Hono().post(
  '/ConvertEnergy',
  tbValidator('json', InputConvertEnergySchema),
  (c) => { throw new Error('Not implemented') },
)
