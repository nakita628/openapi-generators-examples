import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  ListSortDirectionSchema,
  ListSortFieldSchema,
  ShareRelationSchema,
  RegistrySharingScopeSchema,
  AliasListSchema,
  CreatePromptRequestSchema,
  PromptDefinitionSchema,
  CreateSkillRequestSchema,
  SkillDefinitionSchema,
  VoiceGenderSchema,
  VoiceKindSchema,
} from '../components'

export const v2Handler = new Hono()
  .get(
    '/v2/prompts',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pageSize: Schema.optionalKey(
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
          pageToken: Schema.optionalKey(Schema.String),
          alias: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(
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
          'sort.field': Schema.optionalKey(
            ListSortFieldSchema.annotate({ description: 'Defaults to created_at when omitted.' }),
          ),
          'sort.direction': Schema.optionalKey(
            ListSortDirectionSchema.annotate({
              description:
                'Defaults to descending for timestamp fields and ascending for text fields.',
            }),
          ),
          sort_by: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'REST-friendly alias for sort.field. Supported values: created_at, last_modified_at, name, title.',
            }),
          ),
          sort_direction: Schema.optionalKey(
            Schema.String.annotate({
              description: 'REST-friendly alias for sort.direction. Supported values: asc, desc.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/prompts',
    sValidator('json', Schema.toStandardSchemaV1(CreatePromptRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/prompts/:prompt_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ prompt_id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          version: Schema.optionalKey(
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
              .check(Schema.isInt32())
              .annotate({ jsonSchemaExamples: [1] }),
          ),
          alias: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/prompts/:prompt_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ prompt_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/prompts/:prompt_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ prompt_id: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            title: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({ description: 'Display title.' }),
            ),
            description: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({ description: 'Display description.' }),
            ),
            sharingScope: Schema.optionalKey(
              Schema.NullOr(RegistrySharingScopeSchema).annotate({
                description: 'Registry sharing scope.',
              }),
            ),
            workspaceRelation: Schema.optionalKey(
              Schema.NullOr(ShareRelationSchema).annotate({
                description:
                  "Access every workspace member gets when sharing_scope is `workspace`. Defaults to `writer`, which is what a workspace publish granted before this field existed, so omitting it preserves today's behaviour exactly. Rejected unless sharing_scope is `workspace`.",
              }),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              ['title', 'description', 'sharingScope', 'workspaceRelation'].includes(key),
            ),
          ),
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/prompts/:prompt_id/versions',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ prompt_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/prompts/:prompt_id/versions',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ prompt_id: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            definition: PromptDefinitionSchema,
            notes: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({ description: 'Notes for this version.' }),
            ),
            aliases: Schema.optionalKey(
              Schema.Array(Schema.String).annotate({
                description: 'Aliases pointing to this version.',
              }),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['definition', 'notes', 'aliases'].includes(key)),
          ),
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/prompts/:prompt_id/versions/:version',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          prompt_id: Schema.String,
          version: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .annotate({ jsonSchemaExamples: [1] }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/prompts/:prompt_id/versions/:version',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          prompt_id: Schema.String,
          version: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .annotate({ jsonSchemaExamples: [1] }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            notes: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({ description: 'Notes for this version.' }),
            ),
            aliases: Schema.optionalKey(
              AliasListSchema.annotate({ description: 'Aliases pointing to this version.' }),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['notes', 'aliases'].includes(key)),
          ),
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/skills',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pageSize: Schema.optionalKey(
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
          pageToken: Schema.optionalKey(Schema.String),
          alias: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(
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
            ).annotate({
              description:
                'Projection over each listed Skill. definition.description is the only definition path a list accepts; body and assets are read one skill at a time with GetSkill.',
            }),
          ),
          'sort.field': Schema.optionalKey(
            ListSortFieldSchema.annotate({ description: 'Defaults to created_at when omitted.' }),
          ),
          'sort.direction': Schema.optionalKey(
            ListSortDirectionSchema.annotate({
              description:
                'Defaults to descending for timestamp fields and ascending for text fields.',
            }),
          ),
          sort_by: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'REST-friendly alias for sort.field. Supported values: created_at, last_modified_at, name, title.',
            }),
          ),
          sort_direction: Schema.optionalKey(
            Schema.String.annotate({
              description: 'REST-friendly alias for sort.direction. Supported values: asc, desc.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/skills',
    sValidator('json', Schema.toStandardSchemaV1(CreateSkillRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/skills/:skill_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ skill_id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          version: Schema.optionalKey(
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
              .check(Schema.isInt32())
              .annotate({ jsonSchemaExamples: [1] }),
          ),
          alias: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/skills/:skill_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ skill_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/skills/:skill_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ skill_id: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            sharingScope: Schema.optionalKey(
              Schema.NullOr(RegistrySharingScopeSchema).annotate({
                description: 'Registry sharing scope.',
              }),
            ),
            workspaceRelation: Schema.optionalKey(
              Schema.NullOr(ShareRelationSchema).annotate({
                description:
                  "Access every workspace member gets when sharing_scope is `workspace`. Defaults to `writer`, which is what a workspace publish granted before this field existed, so omitting it preserves today's behaviour exactly. Rejected unless sharing_scope is `workspace`.",
              }),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['sharingScope', 'workspaceRelation'].includes(key)),
          ),
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/skills/:skill_id/versions',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ skill_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/skills/:skill_id/versions',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ skill_id: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            definition: SkillDefinitionSchema,
            notes: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({ description: 'Notes for this version.' }),
            ),
            aliases: Schema.optionalKey(
              Schema.Array(Schema.String).annotate({
                description: 'Aliases pointing to this version.',
              }),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['definition', 'notes', 'aliases'].includes(key)),
          ),
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/skills/:skill_id/versions/:version',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          skill_id: Schema.String,
          version: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .annotate({ jsonSchemaExamples: [1] }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/skills/:skill_id/versions/:version',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          skill_id: Schema.String,
          version: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .annotate({ jsonSchemaExamples: [1] }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            notes: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({ description: 'Notes for this version.' }),
            ),
            aliases: Schema.optionalKey(
              AliasListSchema.annotate({ description: 'Aliases pointing to this version.' }),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['notes', 'aliases'].includes(key)),
          ),
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/audio/voices',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page_size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10)))
            .annotate({ description: 'Maximum number of voices to return' }),
          page_token: Schema.optionalKey(
            Schema.Union([
              Schema.String,
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) => (input === 'null' ? null : input),
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Null),
              ),
            ]).annotate({ description: 'Cursor returned as next_page_token by the previous page' }),
          ),
          type: Schema.Literals(['all', 'custom', 'preset'])
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('all')))
            .annotate({ description: 'Filter the voices between customs and presets' }),
          gender: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
                  Schema.Union([
                    Schema.Unknown.pipe(
                      Schema.decodeTo(
                        Schema.Unknown,
                        SchemaTransformation.transform<unknown, unknown>({
                          decode: (input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          encode: (output) => output,
                        }),
                      ),
                      Schema.decodeTo(Schema.Array(VoiceGenderSchema).check(Schema.isMaxLength(3))),
                    ),
                    Schema.Unknown.pipe(
                      Schema.decodeTo(
                        Schema.Unknown,
                        SchemaTransformation.transform<unknown, unknown>({
                          decode: (input) => (input === 'null' ? null : input),
                          encode: (output) => output,
                        }),
                      ),
                      Schema.decodeTo(Schema.Null),
                    ),
                  ]),
                ),
              ),
            ).annotate({ description: 'Keep voices matching any of these genders' }),
          ),
          language: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
                  Schema.Union([
                    Schema.Unknown.pipe(
                      Schema.decodeTo(
                        Schema.Unknown,
                        SchemaTransformation.transform<unknown, unknown>({
                          decode: (input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          encode: (output) => output,
                        }),
                      ),
                      Schema.decodeTo(
                        Schema.Array(
                          Schema.String.check(
                            Schema.makeFilter((input) => [...input].length <= 12, {
                              expected: 'a string of at most 12 characters',
                            }),
                          ),
                        ).check(Schema.isMaxLength(16)),
                      ),
                    ),
                    Schema.Unknown.pipe(
                      Schema.decodeTo(
                        Schema.Unknown,
                        SchemaTransformation.transform<unknown, unknown>({
                          decode: (input) => (input === 'null' ? null : input),
                          encode: (output) => output,
                        }),
                      ),
                      Schema.decodeTo(Schema.Null),
                    ),
                  ]),
                ),
              ),
            ).annotate({ description: 'Keep voices supporting any of these languages' }),
          ),
          query: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 100, {
                  expected: 'a string of at most 100 characters',
                }),
              ),
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) => (input === 'null' ? null : input),
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Null),
              ),
            ]).annotate({ description: 'Case-insensitive match on voice name' }),
          ),
          kind: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
                  Schema.Union([
                    VoiceKindSchema,
                    Schema.Unknown.pipe(
                      Schema.decodeTo(
                        Schema.Unknown,
                        SchemaTransformation.transform<unknown, unknown>({
                          decode: (input) => (input === 'null' ? null : input),
                          encode: (output) => output,
                        }),
                      ),
                      Schema.decodeTo(Schema.Null),
                    ),
                  ]),
                ),
              ),
            ).annotate({ description: 'Keep voices cloned with this technology' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
