import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'
import { IntercomVersionSchema } from '../components'

export const foldersHandler = new Hono()
  .get(
    '/folders',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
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
              .check(Schema.isInt())
              .annotate({ jsonSchemaExamples: [1] }),
          ),
          per_page: Schema.optionalKey(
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
              .check(Schema.isInt())
              .annotate({ jsonSchemaExamples: [50] }),
          ),
          parent_folder_id: Schema.optionalKey(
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
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/folders',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          folder: Schema.Struct({
            name: Schema.String.annotate({
              description: 'The name of the folder',
              jsonSchemaExamples: ['Product Documentation'],
            }),
            description: Schema.optionalKey(
              Schema.String.annotate({
                description: 'The description of the folder',
                jsonSchemaExamples: ['Internal product documentation'],
              }),
            ),
            emoji: Schema.optionalKey(
              Schema.String.annotate({
                description: 'An emoji for the folder',
                jsonSchemaExamples: ['📚'],
              }),
            ),
            parent_folder_id: Schema.optionalKey(
              Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                description: 'The ID of the parent folder',
                jsonSchemaExamples: [null],
              }),
            ),
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/folders/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/folders/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          folder: Schema.Struct({
            name: Schema.optionalKey(
              Schema.String.annotate({
                description: 'The name of the folder',
                jsonSchemaExamples: ['Updated Product Documentation'],
              }),
            ),
            description: Schema.optionalKey(
              Schema.String.annotate({
                description: 'The description of the folder',
                jsonSchemaExamples: ['Updated internal product documentation'],
              }),
            ),
            emoji: Schema.optionalKey(
              Schema.String.annotate({
                description: 'An emoji for the folder',
                jsonSchemaExamples: ['📖'],
              }),
            ),
            parent_folder_id: Schema.optionalKey(
              Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                description:
                  'The ID of the parent folder. Send `null` to move the folder to the top level. If omitted, the parent folder is unchanged.',
                jsonSchemaExamples: [null],
              }),
            ),
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/folders/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
