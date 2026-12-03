import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { InputJsonConversionCSVSchema } from '../components'

export const jsoNtoCsvHandler = new Hono().post(
  '/JSONtoCSV',
  sValidator('json', Schema.toStandardSchemaV1(InputJsonConversionCSVSchema)),
  (c) => { throw new Error('Not implemented') },
)
