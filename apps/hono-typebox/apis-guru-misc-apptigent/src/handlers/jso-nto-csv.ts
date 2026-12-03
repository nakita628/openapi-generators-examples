import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { InputJsonConversionCSVSchema } from '../components'

export const jsoNtoCsvHandler = new Hono().post(
  '/JSONtoCSV',
  tbValidator('json', InputJsonConversionCSVSchema),
  (c) => { throw new Error('Not implemented') },
)
