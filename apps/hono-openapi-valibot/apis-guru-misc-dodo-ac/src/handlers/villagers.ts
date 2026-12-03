import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { Error400Schema, Error401Schema, Error500Schema, VillagerSchema } from '../components'

export const villagersHandler = new Hono().get(
  '/villagers',
  describeRoute({
    description:
      'This endpoint retrieves villager information from the entire *Animal Crossing* series, with the option to filter by species, personality, game, and/or birthday. Filters use the AND operator (e.g. asking for villagers who have species `frog` and personality `smug` will return all smug frogs). Note that villagers only include the animals that act as residents. Special characters, such as Tom Nook and Isabelle, are not accessed through this endpoint.',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(v.array(VillagerSchema)) } },
        description: 'A JSON array of villagers.',
      },
      '400': {
        content: { 'application/json': { schema: resolver(Error400Schema) } },
        description: 'One of the inputs (usually query parameters) has an invalid value.',
      },
      '401': {
        content: { 'application/json': { schema: resolver(Error401Schema) } },
        description: 'Failed to authenticate user from `X-API-KEY`.',
      },
      '500': {
        content: { 'application/json': { schema: resolver(Error500Schema) } },
        description: 'There was an error fetching the requested data.',
      },
    },
    summary: 'Villagers',
  }),
  validator(
    'query',
    v.partial(
      v.object({
        name: v.string(),
        species: v.picklist([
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
        personality: v.picklist([
          'lazy',
          'jock',
          'cranky',
          'smug',
          'normal',
          'peppy',
          'snooty',
          'sisterly',
        ]),
        game: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist(['DNM', 'AC', 'E_PLUS', 'WW', 'CF', 'NL', 'WA', 'NH', 'FILM', 'HHD', 'PC']),
          ),
        ),
        birthmonth: v.string(),
        birthday: v.string(),
        nhdetails: v.string(),
        excludedetails: v.string(),
        thumbsize: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
  ),
  validator(
    'header',
    v.object({
      'x-api-key': v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      'accept-version': v.string(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
