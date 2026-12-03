import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const monitorsHandler = new Hono()
  .get('/monitors', (c) => { throw new Error('Not implemented') })
  .post(
    '/monitors',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          monitor: Schema.optionalKey(
            Schema.Struct({
              collection: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['5852-8d05dd85-222c-1452-553b-e76a531b71ed'],
                }),
              ),
              environment: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['5852-8a4c21ea-2a36-40d1-a82d-d717fac9d6ef'],
                }),
              ),
              name: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['This is a Monitor Name'] }),
              ),
              schedule: Schema.optionalKey(
                Schema.Struct({
                  cron: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['0 0 * * *'] }),
                  ),
                  timezone: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Asia/Kolkata'] }),
                  ),
                }),
              ),
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/monitors/:monitor_uid',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ monitor_uid: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/monitors/:monitor_uid',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ monitor_uid: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          monitor: Schema.optionalKey(
            Schema.Struct({
              name: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Updated Monitor Name'] }),
              ),
              schedule: Schema.optionalKey(
                Schema.Struct({
                  cron: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['*/5 * * * *'] }),
                  ),
                  timezone: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['America/Chicago'] }),
                  ),
                }),
              ),
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/monitors/:monitor_uid',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ monitor_uid: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/monitors/:monitor_uid/run',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ monitor_uid: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
