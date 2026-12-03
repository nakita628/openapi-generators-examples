import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const netHandler = new Hono()
  .post(
    '/net/connect',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          endpoint: Schema.String.annotate({
            description: 'the endpoint to connect to expressed as either IP address or URL',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/net/connections',
    sValidator('json', Schema.toStandardSchemaV1(Schema.Struct({}))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/net/disconnect',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          endpoint: Schema.String.annotate({
            description: 'the endpoint to disconnect from, expressed as either IP address or URL',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/net/status',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          endpoint: Schema.String.annotate({
            description:
              'the endpoint to get the status for, to expressed as either IP address or URL',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
