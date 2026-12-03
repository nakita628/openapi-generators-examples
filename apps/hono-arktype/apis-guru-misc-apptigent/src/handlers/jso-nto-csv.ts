import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { InputJsonConversionCSVSchema } from '../components'

export const jsoNtoCsvHandler = new Hono().post(
  '/JSONtoCSV',
  sValidator('json', InputJsonConversionCSVSchema),
  (c) => { throw new Error('Not implemented') },
)
