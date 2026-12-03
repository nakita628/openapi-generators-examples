import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'

export const villagersHandler = new Hono().get(
  '/villagers',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        name: Schema.optionalKey(Schema.String),
        species: Schema.optionalKey(
          Schema.Literals([
            'alligator',
            'anteater',
            'bear',
            'bird',
            'bull',
            'cat',
            'cub',
            'chicken',
            'cow',
            'deer',
            'dog',
            'duck',
            'eagle',
            'elephant',
            'frog',
            'goat',
            'gorilla',
            'hamster',
            'hippo',
            'horse',
            'koala',
            'kangaroo',
            'lion',
            'monkey',
            'mouse',
            'octopus',
            'ostrich',
            'penguin',
            'pig',
            'rabbit',
            'rhino',
            'sheep',
            'squirrel',
            'tiger',
            'wolf',
          ]),
        ),
        personality: Schema.optionalKey(
          Schema.Literals([
            'lazy',
            'jock',
            'cranky',
            'smug',
            'normal',
            'peppy',
            'snooty',
            'sisterly',
          ]),
        ),
        game: Schema.optionalKey(
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(
                Schema.Literals([
                  'DNM',
                  'AC',
                  'E_PLUS',
                  'WW',
                  'CF',
                  'NL',
                  'WA',
                  'NH',
                  'FILM',
                  'HHD',
                  'PC',
                ]),
              ),
            ),
          ),
        ),
        birthmonth: Schema.optionalKey(Schema.String),
        birthday: Schema.optionalKey(Schema.String),
        nhdetails: Schema.optionalKey(Schema.String),
        excludedetails: Schema.optionalKey(Schema.String),
        thumbsize: Schema.optionalKey(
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
      Schema.Struct({
        'x-api-key': Schema.String.check(Schema.isUUID()),
        'accept-version': Schema.String,
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
