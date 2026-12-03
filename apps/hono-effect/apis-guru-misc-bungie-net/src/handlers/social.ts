import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'

export const socialHandler = new Hono()
  .get('/Social/Friends/', (c) => { throw new Error('Not implemented') })
  .post(
    '/Social/Friends/Add/:membershipId/',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ membershipId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Social/Friends/Remove/:membershipId/',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ membershipId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/Social/Friends/Requests/', (c) => { throw new Error('Not implemented') })
  .post(
    '/Social/Friends/Requests/Accept/:membershipId/',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ membershipId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Social/Friends/Requests/Decline/:membershipId/',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ membershipId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Social/Friends/Requests/Remove/:membershipId/',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ membershipId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Social/PlatformFriends/:friendPlatform/:page/',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          friendPlatform: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          page: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
