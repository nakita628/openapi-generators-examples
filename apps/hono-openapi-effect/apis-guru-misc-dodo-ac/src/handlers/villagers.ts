import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import { Error400Schema, Error401Schema, Error500Schema, VillagerSchema } from '../components'

export const villagersHandler = new Hono().get(
  '/villagers',
  describeRoute({
    description:
      'This endpoint retrieves villager information from the entire *Animal Crossing* series, with the option to filter by species, personality, game, and/or birthday. Filters use the AND operator (e.g. asking for villagers who have species `frog` and personality `smug` will return all smug frogs). Note that villagers only include the animals that act as residents. Special characters, such as Tom Nook and Isabelle, are not accessed through this endpoint.',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(Schema.Array(VillagerSchema))),
          },
        },
        description: 'A JSON array of villagers.',
      },
      '400': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(Error400Schema)) },
        },
        description: 'One of the inputs (usually query parameters) has an invalid value.',
      },
      '401': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(Error401Schema)) },
        },
        description: 'Failed to authenticate user from `X-API-KEY`.',
      },
      '500': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(Error500Schema)) },
        },
        description: 'There was an error fetching the requested data.',
      },
    },
    summary: 'Villagers',
  }),
  validator(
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
  validator(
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
