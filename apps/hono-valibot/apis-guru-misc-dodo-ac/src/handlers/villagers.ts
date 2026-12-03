import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const villagersHandler = new Hono().get(
  '/villagers',
  sValidator(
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
  sValidator(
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
