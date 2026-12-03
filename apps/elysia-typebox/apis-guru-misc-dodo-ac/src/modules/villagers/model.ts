import { t, type UnwrapSchema } from 'elysia'
import { VillagerSchema } from '../../components/schemas'

export const VillagersModel = {
  getVillagersQuery: t.Object({
    name: t.Optional(t.String()),
    species: t.Optional(
      t.UnionEnum(
        [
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
        ],
        { default: undefined },
      ),
    ),
    personality: t.Optional(
      t.UnionEnum(['lazy', 'jock', 'cranky', 'smug', 'normal', 'peppy', 'snooty', 'sisterly'], {
        default: undefined,
      }),
    ),
    game: t.Optional(
      t.Array(
        t.UnionEnum(['DNM', 'AC', 'E_PLUS', 'WW', 'CF', 'NL', 'WA', 'NH', 'FILM', 'HHD', 'PC'], {
          default: undefined,
        }),
      ),
    ),
    birthmonth: t.Optional(t.String()),
    birthday: t.Optional(t.String()),
    nhdetails: t.Optional(t.String()),
    excludedetails: t.Optional(t.String()),
    thumbsize: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  getVillagersHeaders: t.Object({
    'x-api-key': t.String({ format: 'uuid' }),
    'accept-version': t.String(),
  }),
  getVillagersResponse200: t.Array(VillagerSchema),
} as const

export type VillagersModel = {
  [k in keyof typeof VillagersModel]: UnwrapSchema<(typeof VillagersModel)[k]>
}
