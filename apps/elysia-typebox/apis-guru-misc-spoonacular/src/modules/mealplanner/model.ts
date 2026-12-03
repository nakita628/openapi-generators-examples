import { t, type UnwrapSchema } from 'elysia'

export const MealplannerModel = {
  generateMealPlanQuery: t.Object({
    timeFrame: t.Optional(t.String({ example: 'day' })),
    targetCalories: t.Optional(t.Number({ example: 2000 })),
    diet: t.Optional(t.String({ example: 'vegetarian' })),
    exclude: t.Optional(t.String({ example: 'shellfish, olives' })),
  }),
  generateMealPlanResponse200: t.Object(
    {
      meals: t.Array(
        t.Object({
          id: t.Integer({ maximum: 9007199254740991 }),
          imageType: t.String({ minLength: 1 }),
          readyInMinutes: t.Integer({ maximum: 9007199254740991 }),
          servings: t.Number(),
          sourceUrl: t.String({ minLength: 1 }),
          title: t.String({ minLength: 1 }),
        }),
        { minItems: 0, uniqueItems: true },
      ),
      nutrients: t.Object({
        calories: t.Number(),
        carbohydrates: t.Number(),
        fat: t.Number(),
        protein: t.Number(),
      }),
    },
    { description: '' },
  ),
  clearMealPlanDayParams: t.Object({
    username: t.String({ example: 'dsky' }),
    date: t.String({ example: '2020-06-01' }),
  }),
  clearMealPlanDayQuery: t.Object({ hash: t.String() }),
  clearMealPlanDayResponse200: t.Object({}),
  addToMealPlanParams: t.Object({ username: t.String({ example: 'dsky' }) }),
  addToMealPlanQuery: t.Object({ hash: t.String() }),
  addToMealPlanBody: t.Object(
    {
      date: t.Number(),
      position: t.Integer({ maximum: 9007199254740991 }),
      slot: t.Integer({ maximum: 9007199254740991 }),
      type: t.String({ minLength: 1 }),
      value: t.Object({
        ingredients: t.Array(t.Object({ name: t.String({ minLength: 1 }) }), {
          minItems: 0,
          uniqueItems: true,
        }),
      }),
    },
    { description: '' },
  ),
  addToMealPlanResponse200: t.Object({}, { description: '' }),
  deleteFromMealPlanParams: t.Object({
    username: t.String({ example: 'dsky' }),
    id: t.Number({ example: 15678 }),
  }),
  deleteFromMealPlanQuery: t.Object({ hash: t.String() }),
  deleteFromMealPlanResponse200: t.Object({}),
  getShoppingListParams: t.Object({ username: t.String({ example: 'dsky' }) }),
  getShoppingListQuery: t.Object({ hash: t.String() }),
  getShoppingListResponse200: t.Object(
    {
      aisles: t.Array(
        t.Object({
          aisle: t.String({ minLength: 1 }),
          items: t.Optional(
            t.Array(
              t.Object({
                aisle: t.String({ minLength: 1 }),
                cost: t.Number(),
                id: t.Integer({ maximum: 9007199254740991 }),
                ingredientId: t.Integer({ maximum: 9007199254740991 }),
                measures: t.Optional(
                  t.Object({
                    metric: t.Object({ amount: t.Number(), unit: t.String({ minLength: 1 }) }),
                    original: t.Object({ amount: t.Number(), unit: t.String({ minLength: 1 }) }),
                    us: t.Object({ amount: t.Number(), unit: t.String({ minLength: 1 }) }),
                  }),
                ),
                name: t.String({ minLength: 1 }),
                pantryItem: t.Boolean(),
              }),
              { minItems: 0, uniqueItems: true },
            ),
          ),
        }),
        { minItems: 0, uniqueItems: true },
      ),
      cost: t.Number(),
      endDate: t.Number(),
      startDate: t.Number(),
    },
    { description: '' },
  ),
  addToShoppingListParams: t.Object({ username: t.String({ example: 'dsky' }) }),
  addToShoppingListQuery: t.Object({ hash: t.String() }),
  addToShoppingListBody: t.Object(
    { aisle: t.String({ minLength: 1 }), item: t.String({ minLength: 1 }), parse: t.Boolean() },
    { description: '' },
  ),
  addToShoppingListResponse200: t.Object(
    {
      aisles: t.Array(
        t.Object({
          aisle: t.String({ minLength: 1 }),
          items: t.Optional(
            t.Array(
              t.Object({
                aisle: t.String({ minLength: 1 }),
                cost: t.Number(),
                id: t.Integer({ maximum: 9007199254740991 }),
                ingredientId: t.Integer({ maximum: 9007199254740991 }),
                measures: t.Optional(
                  t.Object({
                    metric: t.Object({ amount: t.Number(), unit: t.String({ minLength: 1 }) }),
                    original: t.Object({ amount: t.Number(), unit: t.String({ minLength: 1 }) }),
                    us: t.Object({ amount: t.Number(), unit: t.String({ minLength: 1 }) }),
                  }),
                ),
                name: t.String({ minLength: 1 }),
                pantryItem: t.Boolean(),
              }),
              { minItems: 0, uniqueItems: true },
            ),
          ),
        }),
        { minItems: 0, uniqueItems: true },
      ),
      cost: t.Number(),
      endDate: t.Number(),
      startDate: t.Number(),
    },
    { description: '' },
  ),
  deleteFromShoppingListParams: t.Object({
    username: t.String({ example: 'dsky' }),
    id: t.Number({ example: 15678 }),
  }),
  deleteFromShoppingListQuery: t.Object({ hash: t.String() }),
  deleteFromShoppingListResponse200: t.Object({}),
  generateShoppingListParams: t.Object({
    username: t.String({ example: 'dsky' }),
    'start-date': t.String({ example: '2020-06-01' }),
    'end-date': t.String({ example: '2020-06-07' }),
  }),
  generateShoppingListQuery: t.Object({ hash: t.String() }),
  generateShoppingListResponse200: t.Object(
    {
      aisles: t.Array(
        t.Object({
          aisle: t.String({ minLength: 1 }),
          items: t.Optional(
            t.Array(
              t.Object({
                aisle: t.String({ minLength: 1 }),
                cost: t.Number(),
                id: t.Integer({ maximum: 9007199254740991 }),
                ingredientId: t.Integer({ maximum: 9007199254740991 }),
                measures: t.Optional(
                  t.Object({
                    metric: t.Object({ amount: t.Number(), unit: t.String({ minLength: 1 }) }),
                    original: t.Object({ amount: t.Number(), unit: t.String({ minLength: 1 }) }),
                    us: t.Object({ amount: t.Number(), unit: t.String({ minLength: 1 }) }),
                  }),
                ),
                name: t.String({ minLength: 1 }),
                pantryItem: t.Boolean(),
              }),
              { minItems: 0, uniqueItems: true },
            ),
          ),
        }),
        { minItems: 0, uniqueItems: true },
      ),
      cost: t.Number(),
      endDate: t.Number(),
      startDate: t.Number(),
    },
    { description: '' },
  ),
  getMealPlanTemplatesParams: t.Object({ username: t.String({ example: 'dsky' }) }),
  getMealPlanTemplatesQuery: t.Object({ hash: t.String() }),
  getMealPlanTemplatesResponse200: t.Object(
    {
      templates: t.Array(
        t.Object({
          id: t.Integer({ maximum: 9007199254740991 }),
          name: t.String({ minLength: 1 }),
        }),
        { minItems: 0, uniqueItems: true },
      ),
    },
    { description: '' },
  ),
  addMealPlanTemplateParams: t.Object({ username: t.String({ example: 'dsky' }) }),
  addMealPlanTemplateQuery: t.Object({ hash: t.String({ example: '4b5v4398573406' }) }),
  addMealPlanTemplateResponse200: t.Object(
    {
      items: t.Array(
        t.Object({
          day: t.Integer({ maximum: 9007199254740991 }),
          position: t.Integer({ maximum: 9007199254740991 }),
          slot: t.Integer({ maximum: 9007199254740991 }),
          type: t.String({ minLength: 1 }),
          value: t.Optional(
            t.Object({
              id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
              imageType: t.Optional(t.String({ minLength: 1 })),
              servings: t.Optional(t.Number()),
              title: t.Optional(t.String({ minLength: 1 })),
            }),
          ),
        }),
        { minItems: 1, uniqueItems: true },
      ),
      name: t.String({ minLength: 1 }),
      publishAsPublic: t.Boolean(),
    },
    { description: '' },
  ),
  getMealPlanTemplateParams: t.Object({
    username: t.String({ example: 'dsky' }),
    id: t.Number({ example: 15678 }),
  }),
  getMealPlanTemplateQuery: t.Object({ hash: t.String() }),
  getMealPlanTemplateResponse200: t.Object(
    {
      days: t.Array(
        t.Object({
          day: t.String({ minLength: 1 }),
          items: t.Optional(
            t.Array(
              t.Object({
                id: t.Integer({ maximum: 9007199254740991 }),
                position: t.Integer({ maximum: 9007199254740991 }),
                slot: t.Integer({ maximum: 9007199254740991 }),
                type: t.String({ minLength: 1 }),
                value: t.Optional(
                  t.Object({
                    id: t.Number(),
                    imageType: t.String({ minLength: 1 }),
                    title: t.String({ minLength: 1 }),
                  }),
                ),
              }),
              { minItems: 0, uniqueItems: true },
            ),
          ),
          nutritionSummary: t.Optional(
            t.Object({
              nutrients: t.Array(
                t.Object({
                  amount: t.Number(),
                  name: t.String({ minLength: 1 }),
                  percentDailyNeeds: t.Number(),
                  unit: t.String({ minLength: 1 }),
                }),
                { minItems: 0, uniqueItems: true },
              ),
            }),
          ),
          nutritionSummaryBreakfast: t.Optional(
            t.Object({
              nutrients: t.Array(
                t.Object({
                  amount: t.Number(),
                  name: t.String({ minLength: 1 }),
                  percentDailyNeeds: t.Number(),
                  unit: t.String({ minLength: 1 }),
                }),
                { minItems: 0, uniqueItems: true },
              ),
            }),
          ),
          nutritionSummaryDinner: t.Optional(
            t.Object({
              nutrients: t.Array(
                t.Object({
                  amount: t.Number(),
                  name: t.String({ minLength: 1 }),
                  percentDailyNeeds: t.Number(),
                  unit: t.String({ minLength: 1 }),
                }),
                { minItems: 0, uniqueItems: true },
              ),
            }),
          ),
          nutritionSummaryLunch: t.Optional(
            t.Object({
              nutrients: t.Array(
                t.Object({
                  amount: t.Number(),
                  name: t.String({ minLength: 1 }),
                  percentDailyNeeds: t.Number(),
                  unit: t.String({ minLength: 1 }),
                }),
                { minItems: 0, uniqueItems: true },
              ),
            }),
          ),
        }),
        { minItems: 0, uniqueItems: true },
      ),
      id: t.Integer({ maximum: 9007199254740991 }),
      name: t.String({ minLength: 1 }),
    },
    { description: '' },
  ),
  deleteMealPlanTemplateParams: t.Object({
    username: t.String({ example: 'dsky' }),
    id: t.Number({ example: 15678 }),
  }),
  deleteMealPlanTemplateQuery: t.Object({ hash: t.String({ example: '4b5v4398573406' }) }),
  deleteMealPlanTemplateResponse200: t.Object({}),
  getMealPlanWeekParams: t.Object({
    username: t.String({ example: 'dsky' }),
    'start-date': t.String({ example: '2020-06-01' }),
  }),
  getMealPlanWeekQuery: t.Object({ hash: t.String() }),
  getMealPlanWeekResponse200: t.Object(
    {
      days: t.Array(
        t.Object({
          date: t.Number(),
          day: t.String({ minLength: 1 }),
          items: t.Optional(
            t.Array(
              t.Object({
                id: t.Integer({ maximum: 9007199254740991 }),
                position: t.Integer({ maximum: 9007199254740991 }),
                slot: t.Integer({ maximum: 9007199254740991 }),
                type: t.String({ minLength: 1 }),
                value: t.Optional(
                  t.Object({
                    id: t.Number(),
                    imageType: t.String(),
                    servings: t.Number(),
                    title: t.String({ minLength: 1 }),
                  }),
                ),
              }),
              { minItems: 0, uniqueItems: true },
            ),
          ),
          nutritionSummary: t.Optional(
            t.Object({
              nutrients: t.Array(
                t.Object({
                  amount: t.Number(),
                  name: t.String({ minLength: 1 }),
                  percentDailyNeeds: t.Number(),
                  unit: t.String({ minLength: 1 }),
                }),
                { minItems: 0, uniqueItems: true },
              ),
            }),
          ),
          nutritionSummaryBreakfast: t.Optional(
            t.Object({
              nutrients: t.Array(
                t.Object({
                  amount: t.Number(),
                  name: t.String({ minLength: 1 }),
                  percentDailyNeeds: t.Number(),
                  unit: t.String({ minLength: 1 }),
                }),
                { minItems: 0, uniqueItems: true },
              ),
            }),
          ),
          nutritionSummaryDinner: t.Optional(
            t.Object({
              nutrients: t.Array(
                t.Object({
                  amount: t.Number(),
                  name: t.String({ minLength: 1 }),
                  percentDailyNeeds: t.Number(),
                  unit: t.String({ minLength: 1 }),
                }),
                { minItems: 0, uniqueItems: true },
              ),
            }),
          ),
          nutritionSummaryLunch: t.Optional(
            t.Object({
              nutrients: t.Array(
                t.Object({
                  amount: t.Number(),
                  name: t.String({ minLength: 1 }),
                  percentDailyNeeds: t.Number(),
                  unit: t.String({ minLength: 1 }),
                }),
                { minItems: 0, uniqueItems: true },
              ),
            }),
          ),
        }),
        { minItems: 0, uniqueItems: true },
      ),
    },
    { description: '' },
  ),
} as const

export type MealplannerModel = {
  [k in keyof typeof MealplannerModel]: UnwrapSchema<(typeof MealplannerModel)[k]>
}
