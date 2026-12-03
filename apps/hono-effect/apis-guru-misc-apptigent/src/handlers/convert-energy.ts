import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { InputConvertEnergySchema } from '../components'

export const convertEnergyHandler = new Hono().post(
  '/ConvertEnergy',
  sValidator('json', Schema.toStandardSchemaV1(InputConvertEnergySchema)),
  (c) => { throw new Error('Not implemented') },
)
