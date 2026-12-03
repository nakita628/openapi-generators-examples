import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const backupsHandler = new Hono()
  .get('/backups', (c) => { throw new Error('Not implemented') })
  .post('/backups', (c) => { throw new Error('Not implemented') })
  .get('/backups/:filename', sValidator('param', v.object({ filename: v.string() })), (c) => { throw new Error('Not implemented') })
  .delete('/backups/:filename', sValidator('param', v.object({ filename: v.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/backups/upload',
    sValidator(
      'form',
      v.object({ file: v.pipe(v.file(), v.description('The `.tar.gz` backup archive to upload')) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/backups/settings', (c) => { throw new Error('Not implemented') })
  .patch(
    '/backups/settings',
    sValidator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            schedule: v.picklist(['hourly', 'daily', 'weekly', 'monthly']),
            retentionDays: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(365)),
            enabled: v.boolean(),
          }),
        ),
        v.description('All fields are optional. Only provided fields are updated.'),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
