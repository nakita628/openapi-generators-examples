import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const groupsInfoHandler = new Hono().post(
  '/groups.info',
  sValidator(
    'json',
    z.object({ id: z.uuid().meta({ description: 'Unique identifier for the group.' }) }),
  ),
  (c) => { throw new Error('Not implemented') },
)
