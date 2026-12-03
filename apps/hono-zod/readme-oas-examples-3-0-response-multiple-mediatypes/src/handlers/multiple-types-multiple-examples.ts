import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const multipleTypesMultipleExamplesHandler = new Hono().post(
  '/multiple-types-multiple-examples',
  sValidator(
    'json',
    z.object({
      'string (format: date)': z.iso.date().exactOptional(),
      'string (format: date-time)': z.iso.datetime({ offset: true }).exactOptional(),
      'string (format: string)': z.string().exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
