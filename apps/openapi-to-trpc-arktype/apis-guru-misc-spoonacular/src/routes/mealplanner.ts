import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const mealplannerRouter = t.router({
  getMealplannerGenerate: t.procedure
    .input(
      type({
        'timeFrame?': 'string',
        'targetCalories?': 'number',
        'diet?': 'string',
        'exclude?': 'string',
      }),
    )
    .output(
      type({
        meals: type(
          type(
            type({
              id: 'number.integer',
              imageType: type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
              readyInMinutes: 'number.integer',
              servings: 'number',
              sourceUrl: type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
              title: type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
            }),
          ).array(),
        )
          .and(type('unknown[] >= 0'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        nutrients: type({
          calories: 'number',
          carbohydrates: 'number',
          fat: 'number',
          protein: 'number',
        }),
      }).describe(''),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMealplannerUsernameDayDate: t.procedure
    .input(type({ username: 'string', date: 'string', hash: 'string' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMealplannerUsernameItems: t.procedure
    .input(
      type({
        username: 'string',
        hash: 'string',
        date: 'number',
        position: 'number.integer',
        slot: 'number.integer',
        type: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        value: type({
          ingredients: type(
            type(
              type({
                name: type('string').narrow(
                  (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                ),
              }),
            ).array(),
          )
            .and(type('unknown[] >= 0'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        }),
      }),
    )
    .output(type({}).describe(''))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMealplannerUsernameItemsId: t.procedure
    .input(type({ username: 'string', id: 'number', hash: 'string' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMealplannerUsernameShoppingList: t.procedure
    .input(type({ username: 'string', hash: 'string' }))
    .output(
      type({
        aisles: type(
          type(
            type({
              aisle: type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
              'items?': type(
                type(
                  type({
                    aisle: type('string').narrow(
                      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                    ),
                    cost: 'number',
                    id: 'number.integer',
                    ingredientId: 'number.integer',
                    'measures?': type({
                      metric: type({
                        amount: 'number',
                        unit: type('string').narrow(
                          (data, ctx) =>
                            [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                        ),
                      }),
                      original: type({
                        amount: 'number',
                        unit: type('string').narrow(
                          (data, ctx) =>
                            [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                        ),
                      }),
                      us: type({
                        amount: 'number',
                        unit: type('string').narrow(
                          (data, ctx) =>
                            [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                        ),
                      }),
                    }),
                    name: type('string').narrow(
                      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                    ),
                    pantryItem: 'boolean',
                  }),
                ).array(),
              )
                .and(type('unknown[] >= 0'))
                .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
            }),
          ).array(),
        )
          .and(type('unknown[] >= 0'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        cost: 'number',
        endDate: 'number',
        startDate: 'number',
      }).describe(''),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMealplannerUsernameShoppingListItems: t.procedure
    .input(
      type({
        username: 'string',
        hash: 'string',
        aisle: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        item: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        parse: 'boolean',
      }),
    )
    .output(
      type({
        aisles: type(
          type(
            type({
              aisle: type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
              'items?': type(
                type(
                  type({
                    aisle: type('string').narrow(
                      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                    ),
                    cost: 'number',
                    id: 'number.integer',
                    ingredientId: 'number.integer',
                    'measures?': type({
                      metric: type({
                        amount: 'number',
                        unit: type('string').narrow(
                          (data, ctx) =>
                            [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                        ),
                      }),
                      original: type({
                        amount: 'number',
                        unit: type('string').narrow(
                          (data, ctx) =>
                            [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                        ),
                      }),
                      us: type({
                        amount: 'number',
                        unit: type('string').narrow(
                          (data, ctx) =>
                            [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                        ),
                      }),
                    }),
                    name: type('string').narrow(
                      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                    ),
                    pantryItem: 'boolean',
                  }),
                ).array(),
              )
                .and(type('unknown[] >= 0'))
                .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
            }),
          ).array(),
        )
          .and(type('unknown[] >= 0'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        cost: 'number',
        endDate: 'number',
        startDate: 'number',
      }).describe(''),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMealplannerUsernameShoppingListItemsId: t.procedure
    .input(type({ username: 'string', id: 'number', hash: 'string' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMealplannerUsernameShoppingListStartDateEndDate: t.procedure
    .input(
      type({ username: 'string', 'start-date': 'string', 'end-date': 'string', hash: 'string' }),
    )
    .output(
      type({
        aisles: type(
          type(
            type({
              aisle: type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
              'items?': type(
                type(
                  type({
                    aisle: type('string').narrow(
                      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                    ),
                    cost: 'number',
                    id: 'number.integer',
                    ingredientId: 'number.integer',
                    'measures?': type({
                      metric: type({
                        amount: 'number',
                        unit: type('string').narrow(
                          (data, ctx) =>
                            [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                        ),
                      }),
                      original: type({
                        amount: 'number',
                        unit: type('string').narrow(
                          (data, ctx) =>
                            [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                        ),
                      }),
                      us: type({
                        amount: 'number',
                        unit: type('string').narrow(
                          (data, ctx) =>
                            [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                        ),
                      }),
                    }),
                    name: type('string').narrow(
                      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                    ),
                    pantryItem: 'boolean',
                  }),
                ).array(),
              )
                .and(type('unknown[] >= 0'))
                .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
            }),
          ).array(),
        )
          .and(type('unknown[] >= 0'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        cost: 'number',
        endDate: 'number',
        startDate: 'number',
      }).describe(''),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMealplannerUsernameTemplates: t.procedure
    .input(type({ username: 'string', hash: 'string' }))
    .output(
      type({
        templates: type(
          type(
            type({
              id: 'number.integer',
              name: type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
            }),
          ).array(),
        )
          .and(type('unknown[] >= 0'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }).describe(''),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMealplannerUsernameTemplates: t.procedure
    .input(type({ username: 'string', hash: 'string' }))
    .output(
      type({
        items: type(
          type(
            type({
              day: 'number.integer',
              position: 'number.integer',
              slot: 'number.integer',
              type: type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
              'value?': type({
                'id?': 'number.integer',
                'imageType?': type('string').narrow(
                  (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                ),
                'servings?': 'number',
                'title?': type('string').narrow(
                  (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                ),
              }),
            }),
          ).array(),
        )
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        name: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        publishAsPublic: 'boolean',
      }).describe(''),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMealplannerUsernameTemplatesId: t.procedure
    .input(type({ username: 'string', id: 'number', hash: 'string' }))
    .output(
      type({
        days: type(
          type(
            type({
              day: type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
              'items?': type(
                type(
                  type({
                    id: 'number.integer',
                    position: 'number.integer',
                    slot: 'number.integer',
                    type: type('string').narrow(
                      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                    ),
                    'value?': type({
                      id: 'number',
                      imageType: type('string').narrow(
                        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                      ),
                      title: type('string').narrow(
                        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                      ),
                    }),
                  }),
                ).array(),
              )
                .and(type('unknown[] >= 0'))
                .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
              'nutritionSummary?': type({
                nutrients: type(
                  type(
                    type({
                      amount: 'number',
                      name: type('string').narrow(
                        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                      ),
                      percentDailyNeeds: 'number',
                      unit: type('string').narrow(
                        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                      ),
                    }),
                  ).array(),
                )
                  .and(type('unknown[] >= 0'))
                  .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
              }),
              'nutritionSummaryBreakfast?': type({
                nutrients: type(
                  type(
                    type({
                      amount: 'number',
                      name: type('string').narrow(
                        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                      ),
                      percentDailyNeeds: 'number',
                      unit: type('string').narrow(
                        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                      ),
                    }),
                  ).array(),
                )
                  .and(type('unknown[] >= 0'))
                  .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
              }),
              'nutritionSummaryDinner?': type({
                nutrients: type(
                  type(
                    type({
                      amount: 'number',
                      name: type('string').narrow(
                        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                      ),
                      percentDailyNeeds: 'number',
                      unit: type('string').narrow(
                        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                      ),
                    }),
                  ).array(),
                )
                  .and(type('unknown[] >= 0'))
                  .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
              }),
              'nutritionSummaryLunch?': type({
                nutrients: type(
                  type(
                    type({
                      amount: 'number',
                      name: type('string').narrow(
                        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                      ),
                      percentDailyNeeds: 'number',
                      unit: type('string').narrow(
                        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                      ),
                    }),
                  ).array(),
                )
                  .and(type('unknown[] >= 0'))
                  .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
              }),
            }),
          ).array(),
        )
          .and(type('unknown[] >= 0'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        id: 'number.integer',
        name: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }).describe(''),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMealplannerUsernameTemplatesId: t.procedure
    .input(type({ username: 'string', id: 'number', hash: 'string' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMealplannerUsernameWeekStartDate: t.procedure
    .input(type({ username: 'string', 'start-date': 'string', hash: 'string' }))
    .output(
      type({
        days: type(
          type(
            type({
              date: 'number',
              day: type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
              'items?': type(
                type(
                  type({
                    id: 'number.integer',
                    position: 'number.integer',
                    slot: 'number.integer',
                    type: type('string').narrow(
                      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                    ),
                    'value?': type({
                      id: 'number',
                      imageType: 'string',
                      servings: 'number',
                      title: type('string').narrow(
                        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                      ),
                    }),
                  }),
                ).array(),
              )
                .and(type('unknown[] >= 0'))
                .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
              'nutritionSummary?': type({
                nutrients: type(
                  type(
                    type({
                      amount: 'number',
                      name: type('string').narrow(
                        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                      ),
                      percentDailyNeeds: 'number',
                      unit: type('string').narrow(
                        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                      ),
                    }),
                  ).array(),
                )
                  .and(type('unknown[] >= 0'))
                  .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
              }),
              'nutritionSummaryBreakfast?': type({
                nutrients: type(
                  type(
                    type({
                      amount: 'number',
                      name: type('string').narrow(
                        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                      ),
                      percentDailyNeeds: 'number',
                      unit: type('string').narrow(
                        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                      ),
                    }),
                  ).array(),
                )
                  .and(type('unknown[] >= 0'))
                  .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
              }),
              'nutritionSummaryDinner?': type({
                nutrients: type(
                  type(
                    type({
                      amount: 'number',
                      name: type('string').narrow(
                        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                      ),
                      percentDailyNeeds: 'number',
                      unit: type('string').narrow(
                        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                      ),
                    }),
                  ).array(),
                )
                  .and(type('unknown[] >= 0'))
                  .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
              }),
              'nutritionSummaryLunch?': type({
                nutrients: type(
                  type(
                    type({
                      amount: 'number',
                      name: type('string').narrow(
                        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                      ),
                      percentDailyNeeds: 'number',
                      unit: type('string').narrow(
                        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                      ),
                    }),
                  ).array(),
                )
                  .and(type('unknown[] >= 0'))
                  .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
              }),
            }),
          ).array(),
        )
          .and(type('unknown[] >= 0'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }).describe(''),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
