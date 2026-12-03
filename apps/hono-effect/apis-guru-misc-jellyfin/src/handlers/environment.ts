import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'
import { ValidatePathDtoSchema } from '../components'

export const environmentHandler = new Hono()
  .get('/Environment/DefaultDirectoryBrowser', (c) => { throw new Error('Not implemented') })
  .get(
    '/Environment/DirectoryContents',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          path: Schema.String.annotate({ description: 'The path.' }),
          includeFiles: Schema.String.check(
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
            .annotate({
              description:
                'An optional filter to include or exclude files from the results. true/false.',
            }),
          includeDirectories: Schema.String.check(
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
            .annotate({
              description:
                'An optional filter to include or exclude folders from the results. true/false.',
            }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/Environment/Drives', (c) => { throw new Error('Not implemented') })
  .get('/Environment/NetworkShares', (c) => { throw new Error('Not implemented') })
  .get(
    '/Environment/ParentPath',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ path: Schema.String.annotate({ description: 'The path.' }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Environment/ValidatePath',
    sValidator('json', Schema.toStandardSchemaV1(ValidatePathDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
