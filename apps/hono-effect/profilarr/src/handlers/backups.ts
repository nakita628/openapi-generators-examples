import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const backupsHandler = new Hono()
  .get('/backups', (c) => { throw new Error('Not implemented') })
  .post('/backups', (c) => { throw new Error('Not implemented') })
  .get(
    '/backups/:filename',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ filename: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/backups/:filename',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ filename: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/backups/upload',
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          file: Schema.instanceOf(File).annotate({
            description: 'The `.tar.gz` backup archive to upload',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/backups/settings', (c) => { throw new Error('Not implemented') })
  .patch(
    '/backups/settings',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          schedule: Schema.optionalKey(Schema.Literals(['hourly', 'daily', 'weekly', 'monthly'])),
          retentionDays: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(365),
            ),
          ),
          enabled: Schema.optionalKey(Schema.Boolean),
        }).annotate({ description: 'All fields are optional. Only provided fields are updated.' }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
