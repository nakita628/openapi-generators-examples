import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { VillagerSchema } from '../components'

const t = initTRPC.create()

export const villagersRouter = t.router({
  getVillagers: t.procedure
    .input(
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
        'game?': type(
          "'DNM' | 'AC' | 'E_PLUS' | 'WW' | 'CF' | 'NL' | 'WA' | 'NH' | 'FILM' | 'HHD' | 'PC'",
        ).array(),
        'birthmonth?': 'string',
        'birthday?': 'string',
        'nhdetails?': 'string',
        'excludedetails?': 'string',
        'thumbsize?': 'number.integer',
      }),
    )
    .output(type(VillagerSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
