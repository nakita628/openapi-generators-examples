import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const mealplannerHandler = new Hono()
  .get(
    '/mealplanner/generate',
    tbValidator(
      'query',
      Type.Object({
        timeFrame: Type.Optional(Type.String({ examples: ['day'] })),
        targetCalories: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        diet: Type.Optional(Type.String({ examples: ['vegetarian'] })),
        exclude: Type.Optional(Type.String({ examples: ['shellfish, olives'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/mealplanner/:username/day/:date',
    tbValidator(
      'param',
      Type.Object({
        username: Type.String({ examples: ['dsky'] }),
        date: Type.String({ examples: ['2020-06-01'] }),
      }),
    ),
    tbValidator('query', Type.Object({ hash: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/mealplanner/:username/items',
    tbValidator('param', Type.Object({ username: Type.String({ examples: ['dsky'] }) })),
    tbValidator('query', Type.Object({ hash: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          date: Type.Number(),
          position: Type.Integer(),
          slot: Type.Integer(),
          type: Type.String({ minLength: 1 }),
          value: Type.Object({
            ingredients: Type.Array(Type.Object({ name: Type.String({ minLength: 1 }) }), {
              minItems: 0,
              uniqueItems: true,
            }),
          }),
        },
        { description: '' },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/mealplanner/:username/items/:id',
    tbValidator(
      'param',
      Type.Object({
        username: Type.String({ examples: ['dsky'] }),
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('query', Type.Object({ hash: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mealplanner/:username/shopping-list',
    tbValidator('param', Type.Object({ username: Type.String({ examples: ['dsky'] }) })),
    tbValidator('query', Type.Object({ hash: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/mealplanner/:username/shopping-list/items',
    tbValidator('param', Type.Object({ username: Type.String({ examples: ['dsky'] }) })),
    tbValidator('query', Type.Object({ hash: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          aisle: Type.String({ minLength: 1 }),
          item: Type.String({ minLength: 1 }),
          parse: Type.Boolean(),
        },
        { description: '' },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/mealplanner/:username/shopping-list/items/:id',
    tbValidator(
      'param',
      Type.Object({
        username: Type.String({ examples: ['dsky'] }),
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('query', Type.Object({ hash: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/mealplanner/:username/shopping-list/:start-date/:end-date',
    tbValidator(
      'param',
      Type.Object({
        username: Type.String({ examples: ['dsky'] }),
        'start-date': Type.String({ examples: ['2020-06-01'] }),
        'end-date': Type.String({ examples: ['2020-06-07'] }),
      }),
    ),
    tbValidator('query', Type.Object({ hash: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mealplanner/:username/templates',
    tbValidator('param', Type.Object({ username: Type.String({ examples: ['dsky'] }) })),
    tbValidator('query', Type.Object({ hash: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/mealplanner/:username/templates',
    tbValidator('param', Type.Object({ username: Type.String({ examples: ['dsky'] }) })),
    tbValidator('query', Type.Object({ hash: Type.String({ examples: ['4b5v4398573406'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mealplanner/:username/templates/:id',
    tbValidator(
      'param',
      Type.Object({
        username: Type.String({ examples: ['dsky'] }),
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('query', Type.Object({ hash: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/mealplanner/:username/templates/:id',
    tbValidator(
      'param',
      Type.Object({
        username: Type.String({ examples: ['dsky'] }),
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('query', Type.Object({ hash: Type.String({ examples: ['4b5v4398573406'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mealplanner/:username/week/:start-date',
    tbValidator(
      'param',
      Type.Object({
        username: Type.String({ examples: ['dsky'] }),
        'start-date': Type.String({ examples: ['2020-06-01'] }),
      }),
    ),
    tbValidator('query', Type.Object({ hash: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
