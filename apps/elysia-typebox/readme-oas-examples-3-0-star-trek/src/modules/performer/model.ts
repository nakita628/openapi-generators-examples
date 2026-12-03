import { t, type UnwrapSchema } from 'elysia'

export const PerformerModel = {
  getPerformerQuery: t.Object({ uid: t.String(), apiKey: t.Optional(t.String()) }),
  getPerformerSearchQuery: t.Object({
    pageNumber: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    pageSize: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    apiKey: t.Optional(t.String()),
  }),
  postPerformerSearchQuery: t.Object({
    pageNumber: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    pageSize: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    sort: t.Optional(t.String()),
    apiKey: t.Optional(t.String()),
  }),
  postPerformerSearchBody: t.Object({
    name: t.Optional(t.String({ description: 'Performer name' })),
    birthName: t.Optional(t.String({ description: 'Performer birth name' })),
    gender: t.Optional(t.String({ description: 'Performer gender' })),
    dateOfBirthFrom: t.Optional(t.Date({ description: 'Minimal date the performer was born' })),
    dateOfBirthTo: t.Optional(t.Date({ description: 'Maximal date the performer was born' })),
    placeOfBirth: t.Optional(t.String({ description: 'Place the performer was born' })),
    dateOfDeathFrom: t.Optional(t.Date({ description: 'Minimal date the performer died' })),
    dateOfDeathTo: t.Optional(t.Date({ description: 'Maximal date the performer died' })),
    placeOfDeath: t.Optional(t.String({ description: 'Place the performer died' })),
    animalPerformer: t.Optional(
      t.BooleanString({ description: 'Whether it should be an animal performer' }),
    ),
    disPerformer: t.Optional(
      t.BooleanString({
        description: 'Whether it should be a performer that appeared in Star Trek: Discovery',
      }),
    ),
    ds9Performer: t.Optional(
      t.BooleanString({
        description: 'Whether it should be a performer that appeared in Star Trek: Deep Space Nine',
      }),
    ),
    entPerformer: t.Optional(
      t.BooleanString({
        description: 'Whether it should be a performer that appeared in Star Trek: Enterprise',
      }),
    ),
    filmPerformer: t.Optional(
      t.BooleanString({
        description: 'Whether it should be a performer that appeared in a Star Trek movie',
      }),
    ),
    standInPerformer: t.Optional(
      t.BooleanString({ description: 'Whether it should be a stand-in performer' }),
    ),
    stuntPerformer: t.Optional(
      t.BooleanString({ description: 'Whether it should be a stunt performer' }),
    ),
    tasPerformer: t.Optional(
      t.BooleanString({
        description:
          'Whether it should be a performer that appeared in Star Trek: The Animated Series',
      }),
    ),
    tngPerformer: t.Optional(
      t.BooleanString({
        description:
          'Whether it should be a performer that appeared in Star Trek: The Next Generation',
      }),
    ),
    tosPerformer: t.Optional(
      t.BooleanString({
        description:
          'Whether it should be a performer that appeared in Star Trek: The Original Series',
      }),
    ),
    videoGamePerformer: t.Optional(
      t.BooleanString({ description: 'Whether it should be a video game performer' }),
    ),
    voicePerformer: t.Optional(
      t.BooleanString({ description: 'Whether it should be a voice performer' }),
    ),
    voyPerformer: t.Optional(
      t.BooleanString({
        description: 'Whether it should be a performer that appeared in Star Trek: Voyager',
      }),
    ),
  }),
} as const

export type PerformerModel = {
  [k in keyof typeof PerformerModel]: UnwrapSchema<(typeof PerformerModel)[k]>
}
