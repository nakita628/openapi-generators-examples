import { t } from 'elysia'

export const PetSchema = t.Object({ pet_type: t.String() })

export const DogSchema = t.Intersect(
  [
    PetSchema,
    t.Object({
      bark: t.Optional(t.Boolean()),
      breed: t.Optional(
        t.UnionEnum(['Dingo', 'Husky', 'Retriever', 'Shepherd'], { default: undefined }),
      ),
    }),
  ],
  { title: 'Woof' },
)

export const CatSchema = t.Intersect(
  [
    PetSchema,
    t.Object({
      hunts: t.Optional(t.Boolean()),
      age: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    }),
  ],
  { title: 'Meow' },
)

export const Object1Schema = t.Object(
  { a: t.Optional(t.String()), b: t.Optional(t.String()) },
  { title: 'First type of object' },
)

export const Object2Schema = t.Object(
  { c: t.Optional(t.String()), d: t.Optional(t.String()) },
  { title: 'Second type of object' },
)

export const String1Schema = t.String()

export const String2Schema = t.String()
