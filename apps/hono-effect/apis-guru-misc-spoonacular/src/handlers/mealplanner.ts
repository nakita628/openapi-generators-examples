import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'

export const mealplannerHandler = new Hono()
  .get(
    '/mealplanner/generate',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          timeFrame: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['day'] })),
          targetCalories: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: [2000] }),
          ),
          diet: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['vegetarian'] })),
          exclude: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['shellfish, olives'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/mealplanner/:username/day/:date',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          username: Schema.String.annotate({ jsonSchemaExamples: ['dsky'] }),
          date: Schema.String.annotate({ jsonSchemaExamples: ['2020-06-01'] }),
        }),
      ),
    ),
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ hash: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/mealplanner/:username/items',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ username: Schema.String.annotate({ jsonSchemaExamples: ['dsky'] }) }),
      ),
    ),
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ hash: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          date: Schema.Number,
          position: Schema.Number.check(Schema.isInt()),
          slot: Schema.Number.check(Schema.isInt()),
          type: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          value: Schema.Struct({
            ingredients: Schema.Array(
              Schema.Struct({
                name: Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                ),
              }),
            ).check(Schema.isMinLength(0), Schema.isUnique()),
          }),
        }).annotate({ description: '' }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/mealplanner/:username/items/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          username: Schema.String.annotate({ jsonSchemaExamples: ['dsky'] }),
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [15678] }),
        }),
      ),
    ),
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ hash: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mealplanner/:username/shopping-list',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ username: Schema.String.annotate({ jsonSchemaExamples: ['dsky'] }) }),
      ),
    ),
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ hash: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/mealplanner/:username/shopping-list/items',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ username: Schema.String.annotate({ jsonSchemaExamples: ['dsky'] }) }),
      ),
    ),
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ hash: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          aisle: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          item: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          parse: Schema.Boolean,
        }).annotate({ description: '' }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/mealplanner/:username/shopping-list/items/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          username: Schema.String.annotate({ jsonSchemaExamples: ['dsky'] }),
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [15678] }),
        }),
      ),
    ),
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ hash: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/mealplanner/:username/shopping-list/:start-date/:end-date',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          username: Schema.String.annotate({ jsonSchemaExamples: ['dsky'] }),
          'start-date': Schema.String.annotate({ jsonSchemaExamples: ['2020-06-01'] }),
          'end-date': Schema.String.annotate({ jsonSchemaExamples: ['2020-06-07'] }),
        }),
      ),
    ),
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ hash: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mealplanner/:username/templates',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ username: Schema.String.annotate({ jsonSchemaExamples: ['dsky'] }) }),
      ),
    ),
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ hash: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/mealplanner/:username/templates',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ username: Schema.String.annotate({ jsonSchemaExamples: ['dsky'] }) }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ hash: Schema.String.annotate({ jsonSchemaExamples: ['4b5v4398573406'] }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mealplanner/:username/templates/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          username: Schema.String.annotate({ jsonSchemaExamples: ['dsky'] }),
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [15678] }),
        }),
      ),
    ),
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ hash: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/mealplanner/:username/templates/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          username: Schema.String.annotate({ jsonSchemaExamples: ['dsky'] }),
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [15678] }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ hash: Schema.String.annotate({ jsonSchemaExamples: ['4b5v4398573406'] }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mealplanner/:username/week/:start-date',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          username: Schema.String.annotate({ jsonSchemaExamples: ['dsky'] }),
          'start-date': Schema.String.annotate({ jsonSchemaExamples: ['2020-06-01'] }),
        }),
      ),
    ),
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ hash: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
