import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const villagersHandler = new Hono().get(
  '/villagers',
  sValidator(
    'query',
    type({
      'name?': 'string',
      'species?': type.enumerated(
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
      ),
      'personality?':
        "'lazy' | 'jock' | 'cranky' | 'smug' | 'normal' | 'peppy' | 'snooty' | 'sisterly'",
      'game?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'DNM' | 'AC' | 'E_PLUS' | 'WW' | 'CF' | 'NL' | 'WA' | 'NH' | 'FILM' | 'HHD' | 'PC'",
        ).array(),
      ),
      'birthmonth?': 'string',
      'birthday?': 'string',
      'nhdetails?': 'string',
      'excludedetails?': 'string',
      'thumbsize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  ),
  sValidator('header', type({ 'x-api-key': 'string.uuid', 'accept-version': 'string' })),
  (c) => { throw new Error('Not implemented') },
)
