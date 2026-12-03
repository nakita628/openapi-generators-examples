import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const ocsHandler = new Hono()
  .get(
    '/ocs/v2.php/apps/files_reminders/api/v:version/:fileId',
    sValidator(
      'param',
      z.object({ version: z.string().regex(/^1$/), fileId: z.coerce.bigint().pipe(z.int64()) }),
    ),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/ocs/v2.php/apps/files_reminders/api/v:version/:fileId',
    sValidator(
      'param',
      z.object({ version: z.string().regex(/^1$/), fileId: z.coerce.bigint().pipe(z.int64()) }),
    ),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    sValidator(
      'json',
      z.object({
        dueDate: z.string().meta({ description: 'ISO 8601 formatted date time string' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ocs/v2.php/apps/files_reminders/api/v:version/:fileId',
    sValidator(
      'param',
      z.object({ version: z.string().regex(/^1$/), fileId: z.coerce.bigint().pipe(z.int64()) }),
    ),
    sValidator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
