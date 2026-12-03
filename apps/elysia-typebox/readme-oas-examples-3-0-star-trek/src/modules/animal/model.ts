import { t, type UnwrapSchema } from 'elysia'

export const AnimalModel = {
  getAnimalQuery: t.Object({ uid: t.String(), apiKey: t.Optional(t.String()) }),
  getAnimalSearchQuery: t.Object({
    pageNumber: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    pageSize: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    apiKey: t.Optional(t.String()),
  }),
  postAnimalSearchQuery: t.Object({
    pageNumber: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    pageSize: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    sort: t.Optional(t.String()),
    apiKey: t.Optional(t.String()),
  }),
  postAnimalSearchBody: t.Object({
    name: t.Optional(t.String({ description: 'Animal name' })),
    earthAnimal: t.Optional(
      t.BooleanString({ description: 'Whether it should be an earth animal' }),
    ),
    earthInsect: t.Optional(
      t.BooleanString({ description: 'Whether it should be an earth insect' }),
    ),
    avian: t.Optional(t.BooleanString({ description: 'Whether it should be an avian' })),
    canine: t.Optional(t.BooleanString({ description: 'Whether it should be a canine' })),
    feline: t.Optional(t.BooleanString({ description: 'Whether it should be a feline' })),
  }),
} as const

export type AnimalModel = { [k in keyof typeof AnimalModel]: UnwrapSchema<(typeof AnimalModel)[k]> }
