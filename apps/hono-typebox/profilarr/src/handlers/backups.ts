import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const backupsHandler = new Hono()
  .get('/backups', (c) => { throw new Error('Not implemented') })
  .post('/backups', (c) => { throw new Error('Not implemented') })
  .get(
    '/backups/:filename',
    tbValidator('param', Type.Object({ filename: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/backups/:filename',
    tbValidator('param', Type.Object({ filename: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/backups/upload',
    tbValidator(
      'form',
      Type.Object({ file: Type.String({ description: 'The `.tar.gz` backup archive to upload' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/backups/settings', (c) => { throw new Error('Not implemented') })
  .patch(
    '/backups/settings',
    tbValidator(
      'json',
      Type.Object(
        {
          schedule: Type.Optional(
            Type.Union([
              Type.Literal('hourly'),
              Type.Literal('daily'),
              Type.Literal('weekly'),
              Type.Literal('monthly'),
            ]),
          ),
          retentionDays: Type.Optional(Type.Integer({ minimum: 1, maximum: 365 })),
          enabled: Type.Optional(Type.Boolean()),
        },
        { description: 'All fields are optional. Only provided fields are updated.' },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
