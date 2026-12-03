import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const blueprintsHandler = new Hono()
  .get(
    '/blueprints',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ownerId: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          cursor: Schema.optionalKey(Schema.String),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(20)))
            .annotate({ description: 'Defaults to 20' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/blueprints/validate',
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ownerId: Schema.String.annotate({
            description:
              'The ID of the workspace to validate against. Obtain your workspace ID from its Settings page in the Render Dashboard.',
            jsonSchemaExamples: ['tea-cjnxpkdhshc73d12t9i0'],
          }),
          file: Schema.instanceOf(File).annotate({
            description: 'The render.yaml file to validate, as a binary file.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/blueprints/:blueprintId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          blueprintId: Schema.String.check(Schema.isPattern(/^exs-[0-9a-z]{20}$/)).annotate({
            jsonSchemaExamples: ['exs-cph1rs3idesc73a2b2mg'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/blueprints/:blueprintId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          blueprintId: Schema.String.check(Schema.isPattern(/^exs-[0-9a-z]{20}$/)).annotate({
            jsonSchemaExamples: ['exs-cph1rs3idesc73a2b2mg'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/blueprints/:blueprintId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          blueprintId: Schema.String.check(Schema.isPattern(/^exs-[0-9a-z]{20}$/)).annotate({
            jsonSchemaExamples: ['exs-cph1rs3idesc73a2b2mg'],
          }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(Schema.String),
          autoSync: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Configuration value that controls whether or not this blueprint will be re-synced on each git push to the configured branch.\nEven when true, autoSync will not apply when the blueprint has the Created status, which indicates its first sync has not yet been approved.\nOther conditions, such as a locked workspace, can also prevent automatic syncing even when this is true.\n',
            }),
          ),
          path: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Path to the Blueprint file in the repository',
              jsonSchemaExamples: ['render.yaml'],
            }),
          ),
          branch: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ).annotate({
              description:
                'The Git branch to read the Blueprint file from. Requires Blueprint onboarding early access.\nThe branch must contain a Blueprint file at the configured path.\nUpdating this field does not plan a sync.\n',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/blueprints/:blueprintId/syncs',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(Schema.String),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(20)))
            .annotate({ description: 'Defaults to 20' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
