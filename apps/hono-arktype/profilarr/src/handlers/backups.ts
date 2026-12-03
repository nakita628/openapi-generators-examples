import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const backupsHandler = new Hono()
  .get('/backups', (c) => { throw new Error('Not implemented') })
  .post('/backups', (c) => { throw new Error('Not implemented') })
  .get('/backups/:filename', sValidator('param', type({ filename: 'string' })), (c) => { throw new Error('Not implemented') })
  .delete('/backups/:filename', sValidator('param', type({ filename: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/backups/upload',
    sValidator(
      'form',
      type({ file: type('File').describe('The `.tar.gz` backup archive to upload') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/backups/settings', (c) => { throw new Error('Not implemented') })
  .patch(
    '/backups/settings',
    sValidator(
      'json',
      type({
        'schedule?': "'hourly' | 'daily' | 'weekly' | 'monthly'",
        'retentionDays?': 'number.integer >= 1 & number.integer <= 365',
        'enabled?': 'boolean',
      }).describe('All fields are optional. Only provided fields are updated.'),
    ),
    (c) => { throw new Error('Not implemented') },
  )
