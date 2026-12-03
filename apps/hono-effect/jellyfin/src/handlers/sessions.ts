import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  BaseItemKindSchema,
  ClientCapabilitiesDtoSchema,
  GeneralCommandSchema,
  GeneralCommandTypeSchema,
  MediaTypeSchema,
  MessageCommandSchema,
  PlayCommandSchema,
  PlaybackProgressInfoSchema,
  PlaybackStartInfoSchema,
  PlaybackStopInfoSchema,
  PlaystateCommandSchema,
} from '../components'

export const sessionsHandler = new Hono()
  .post(
    '/Sessions/Playing',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        PlaybackStartInfoSchema.annotate({ description: 'Class PlaybackStartInfo.' }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Sessions/Playing/Ping',
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ playSessionId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Sessions/Playing/Progress',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        PlaybackProgressInfoSchema.annotate({ description: 'Class PlaybackProgressInfo.' }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Sessions/Playing/Stopped',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        PlaybackStopInfoSchema.annotate({ description: 'Class PlaybackStopInfo.' }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Sessions',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          controllableByUserId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          deviceId: Schema.optionalKey(Schema.String),
          activeWithinSeconds: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Sessions/:sessionId/Command',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ sessionId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(GeneralCommandSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Sessions/:sessionId/Command/:command',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sessionId: Schema.String,
          command: GeneralCommandTypeSchema.annotate({
            description: 'This exists simply to identify a set of known commands.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Sessions/:sessionId/Message',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ sessionId: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        MessageCommandSchema.annotate({
          description: 'A command to display a message on a client.',
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Sessions/:sessionId/Playing',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ sessionId: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          playCommand: PlayCommandSchema.annotate({ description: 'Enum PlayCommand.' }),
          itemIds: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String.check(Schema.isUUID()))),
          ),
          startPositionTicks: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
          mediaSourceId: Schema.optionalKey(Schema.String),
          audioStreamIndex: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          ),
          subtitleStreamIndex: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          ),
          startIndex: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Sessions/:sessionId/Playing/:command',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sessionId: Schema.String,
          command: PlaystateCommandSchema.annotate({ description: 'Enum PlaystateCommand.' }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          seekPositionTicks: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
          controllingUserId: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Sessions/:sessionId/System/:command',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sessionId: Schema.String,
          command: GeneralCommandTypeSchema.annotate({
            description: 'This exists simply to identify a set of known commands.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Sessions/:sessionId/User/:userId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ sessionId: Schema.String, userId: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Sessions/:sessionId/User/:userId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ sessionId: Schema.String, userId: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Sessions/:sessionId/Viewing',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ sessionId: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          itemType: BaseItemKindSchema.annotate({ description: 'The base item kind.' }),
          itemId: Schema.String,
          itemName: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Sessions/Capabilities',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.String),
          playableMediaTypes: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(MediaTypeSchema)),
            ),
          ),
          supportedCommands: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(GeneralCommandTypeSchema)),
            ),
          ),
          supportsMediaControl: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
          supportsPersistentIdentifier: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Sessions/Capabilities/Full',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.optionalKey(Schema.String) })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        ClientCapabilitiesDtoSchema.annotate({ description: 'Client capabilities dto.' }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/Sessions/Logout', (c) => { throw new Error('Not implemented') })
  .post(
    '/Sessions/Viewing',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ sessionId: Schema.optionalKey(Schema.String), itemId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
