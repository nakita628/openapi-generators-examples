import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const dataAttributesDeleteHandler = new Hono().post(
  '/dataAttributes.delete',
  sValidator(
    'json',
    z.object({ id: z.uuid().meta({ description: 'Unique identifier for the data attribute.' }) }),
  ),
  (c) => { throw new Error('Not implemented') },
)
