import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const backupsHandler = new Hono()
  .get('/backups', (c) => { throw new Error('Not implemented') })
  .post('/backups', (c) => { throw new Error('Not implemented') })
  .get('/backups/:filename', sValidator('param', z.object({ filename: z.string() })), (c) => { throw new Error('Not implemented') })
  .delete('/backups/:filename', sValidator('param', z.object({ filename: z.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/backups/upload',
    sValidator(
      'form',
      z.object({ file: z.file().meta({ description: 'The `.tar.gz` backup archive to upload' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/backups/settings', (c) => { throw new Error('Not implemented') })
  .patch(
    '/backups/settings',
    sValidator(
      'json',
      z
        .object({
          schedule: z.enum(['hourly', 'daily', 'weekly', 'monthly']).exactOptional(),
          retentionDays: z.int().min(1).max(365).exactOptional(),
          enabled: z.boolean().exactOptional(),
        })
        .meta({ description: 'All fields are optional. Only provided fields are updated.' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
