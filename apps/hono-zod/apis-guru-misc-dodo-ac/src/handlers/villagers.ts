import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const villagersHandler = new Hono().get(
  '/villagers',
  sValidator(
    'query',
    z.object({
      name: z.string().exactOptional(),
      species: z
        .enum([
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
        ])
        .exactOptional(),
      personality: z
        .enum(['lazy', 'jock', 'cranky', 'smug', 'normal', 'peppy', 'snooty', 'sisterly'])
        .exactOptional(),
      game: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z.enum(['DNM', 'AC', 'E_PLUS', 'WW', 'CF', 'NL', 'WA', 'NH', 'FILM', 'HHD', 'PC']),
          ),
        )
        .exactOptional(),
      birthmonth: z.string().exactOptional(),
      birthday: z.string().exactOptional(),
      nhdetails: z.string().exactOptional(),
      excludedetails: z.string().exactOptional(),
      thumbsize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  ),
  sValidator('header', z.object({ 'x-api-key': z.uuid(), 'accept-version': z.string() })),
  (c) => { throw new Error('Not implemented') },
)
