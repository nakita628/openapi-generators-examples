import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const dataAttributesInfoHandler = new Hono().post(
  '/dataAttributes.info',
  sValidator(
    'json',
    z.object({ id: z.uuid().meta({ description: 'Unique identifier for the data attribute.' }) }),
  ),
  (c) => { throw new Error('Not implemented') },
)
