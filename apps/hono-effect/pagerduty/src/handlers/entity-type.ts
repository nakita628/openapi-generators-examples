import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const entityTypeHandler = new Hono()
  .post(
    '/:entity_type/:id/change_tags',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          entity_type: Schema.Literals(['users', 'teams', 'escalation_policies']),
          id: Schema.String,
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed('application/vnd.pagerduty+json;version=2'),
            ),
          ),
          'content-type': Schema.Literal('application/json').pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          add: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                type: Schema.Literals(['tag', 'tag_reference']),
                label: Schema.optionalKey(
                  Schema.String.check(
                    Schema.makeFilter((input) => [...input].length <= 191, {
                      expected: 'a string of at most 191 characters',
                    }),
                  ).annotate({
                    description: 'The label of the tag. Should be used when type is "tag".',
                  }),
                ),
                id: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'The id of the tag. Should be used when type is "tag_reference".',
                    readOnly: true,
                  }),
                ),
              }),
            ).annotate({
              description:
                'Array of tags and/or tag references to add to the entity.\nFor elements with type `tag_reference`, the tag with the corresponding `id` is added to the entity.\nFor elements with type `tag`, if there is an existing tag with the given\nlabel that tag is added to the entity. If there is no existing tag with that label and the user has permission\nto create tags, a new tag is created with that label and assigned to the entity.\n',
            }),
          ),
          remove: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                type: Schema.Literal('tag_reference'),
                id: Schema.String.annotate({ description: 'The id of the tag', readOnly: true }),
              }),
            ).annotate({ description: 'Array of tag references to remove from the entity.' }),
          ),
        }).annotate({ description: 'Tags to add to or remove from the entity.' }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:entity_type/:id/tags',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          entity_type: Schema.Literals(['users', 'teams', 'escalation_policies']),
          id: Schema.String,
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(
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
              .check(Schema.isInt()),
          ),
          offset: Schema.optionalKey(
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
              .check(Schema.isInt()),
          ),
          total: Schema.String.check(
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
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed('application/vnd.pagerduty+json;version=2'),
            ),
          ),
          'content-type': Schema.Literal('application/json').pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
