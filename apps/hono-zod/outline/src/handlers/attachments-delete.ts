import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const attachmentsDeleteHandler = new Hono().post(
  '/attachments.delete',
  sValidator(
    'json',
    z.object({ id: z.uuid().meta({ description: 'Unique identifier for the attachment.' }) }),
  ),
  (c) => { throw new Error('Not implemented') },
)
