import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'

export const callsHandler = new Hono()
  .get(
    '/calls/bigbluebutton/create',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          meeting_name: Schema.String,
          voice_only: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/calls/nextcloud_talk/create',
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          room_name: Schema.String.annotate({
            description: 'Room name for the Nextcloud Talk conversation.\n',
            jsonSchemaExamples: ['#Test > team check-in'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/calls/webex/create', (c) => { throw new Error('Not implemented') })
  .post('/calls/google_meet/create', (c) => { throw new Error('Not implemented') })
  .post('/calls/constructorgroups/create', (c) => { throw new Error('Not implemented') })
