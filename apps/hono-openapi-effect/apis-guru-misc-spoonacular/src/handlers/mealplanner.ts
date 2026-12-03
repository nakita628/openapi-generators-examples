import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'

export const mealplannerHandler = new Hono()
  .get(
    '/mealplanner/generate',
    describeRoute({
      deprecated: false,
      description: 'Generate a meal plan with three meals per day (breakfast, lunch, and dinner).',
      externalDocs: {
        description: 'Read entire docs',
        url: 'https://spoonacular.com/food-api/docs#Generate-Meal-Plan',
      },
      operationId: 'generateMealPlan',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: {
                    meals: [
                      {
                        id: 655219,
                        imageType: 'jpg',
                        readyInMinutes: 45,
                        servings: 1,
                        sourceUrl:
                          'https://spoonacular.com/recipes/peanut-butter-and-chocolate-oatmeal-655219',
                        title: 'Peanut Butter And Chocolate Oatmeal',
                      },
                      {
                        id: 649931,
                        imageType: 'jpg',
                        readyInMinutes: 45,
                        servings: 4,
                        sourceUrl:
                          'https://spoonacular.com/recipes/lentil-salad-with-vegetables-649931',
                        title: 'Lentil Salad With Vegetables',
                      },
                      {
                        id: 632854,
                        imageType: 'jpg',
                        readyInMinutes: 45,
                        servings: 4,
                        sourceUrl: 'https://spoonacular.com/recipes/asian-noodles-632854',
                        title: 'Asian Noodles',
                      },
                    ],
                    nutrients: {
                      calories: 1735.81,
                      carbohydrates: 235.17,
                      fat: 69.22,
                      protein: 55.43,
                    },
                  },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    meals: Schema.Array(
                      Schema.Struct({
                        id: Schema.Number.check(Schema.isInt()),
                        imageType: Schema.String.check(
                          Schema.makeFilter((input) => [...input].length >= 1, {
                            expected: 'a string of at least 1 character',
                          }),
                        ),
                        readyInMinutes: Schema.Number.check(Schema.isInt()),
                        servings: Schema.Number,
                        sourceUrl: Schema.String.check(
                          Schema.makeFilter((input) => [...input].length >= 1, {
                            expected: 'a string of at least 1 character',
                          }),
                        ),
                        title: Schema.String.check(
                          Schema.makeFilter((input) => [...input].length >= 1, {
                            expected: 'a string of at least 1 character',
                          }),
                        ),
                      }),
                    ).check(Schema.isMinLength(0), Schema.isUnique()),
                    nutrients: Schema.Struct({
                      calories: Schema.Number,
                      carbohydrates: Schema.Number,
                      fat: Schema.Number,
                      protein: Schema.Number,
                    }),
                  }).annotate({ description: '' }),
                ),
              ),
            },
          },
          description: 'Success',
          headers: {},
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary: 'Generate Meal Plan',
      tags: ['meal planning'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          timeFrame: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['day'] })),
          targetCalories: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: [2000] }),
          ),
          diet: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['vegetarian'] })),
          exclude: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['shellfish, olives'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/mealplanner/:username/day/:date',
    describeRoute({
      deprecated: false,
      description: "Delete all planned items from the user's meal plan for a specific day.",
      externalDocs: {
        description: 'Read entire docs',
        url: 'https://spoonacular.com/food-api/docs#Clear-Meal-Plan-Day',
      },
      operationId: 'clearMealPlanDay',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))) },
          },
          description: 'Success',
          headers: {},
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary: 'Clear Meal Plan Day',
      tags: ['meal planning'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          username: Schema.String.annotate({ jsonSchemaExamples: ['dsky'] }),
          date: Schema.String.annotate({ jsonSchemaExamples: ['2020-06-01'] }),
        }),
      ),
    ),
    validator('query', Schema.toStandardSchemaV1(Schema.Struct({ hash: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/mealplanner/:username/items',
    describeRoute({
      deprecated: false,
      description: "Add an item to the user's meal plan.",
      externalDocs: {
        description: 'Read entire docs',
        url: 'https://spoonacular.com/food-api/docs#Add-to-Meal-Plan',
      },
      operationId: 'addToMealPlan',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {},
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Struct({}).annotate({ description: '' })),
              ),
            },
          },
          description: 'Success',
          headers: {},
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary: 'Add to Meal Plan',
      tags: ['meal planning'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ username: Schema.String.annotate({ jsonSchemaExamples: ['dsky'] }) }),
      ),
    ),
    validator('query', Schema.toStandardSchemaV1(Schema.Struct({ hash: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          date: Schema.Number,
          position: Schema.Number.check(Schema.isInt()),
          slot: Schema.Number.check(Schema.isInt()),
          type: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          value: Schema.Struct({
            ingredients: Schema.Array(
              Schema.Struct({
                name: Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                ),
              }),
            ).check(Schema.isMinLength(0), Schema.isUnique()),
          }),
        }).annotate({ description: '' }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/mealplanner/:username/items/:id',
    describeRoute({
      deprecated: false,
      description: "Delete an item from the user's meal plan.",
      externalDocs: {
        description: 'Read entire docs',
        url: 'https://spoonacular.com/food-api/docs#Delete-from-Meal-Plan',
      },
      operationId: 'deleteFromMealPlan',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))) },
          },
          description: 'Success',
          headers: {},
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary: 'Delete from Meal Plan',
      tags: ['meal planning'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          username: Schema.String.annotate({ jsonSchemaExamples: ['dsky'] }),
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [15678] }),
        }),
      ),
    ),
    validator('query', Schema.toStandardSchemaV1(Schema.Struct({ hash: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mealplanner/:username/shopping-list',
    describeRoute({
      deprecated: false,
      description: 'Get the current shopping list for the given user.',
      externalDocs: {
        description: 'Read entire docs',
        url: 'https://spoonacular.com/food-api/docs#Get-Shopping-List',
      },
      operationId: 'getShoppingList',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: {
                    aisles: [
                      {
                        aisle: 'Baking',
                        items: [
                          {
                            aisle: 'Baking',
                            cost: 0.71,
                            id: 115388,
                            ingredientId: 18369,
                            measures: {
                              metric: { amount: 1, unit: 'pkg' },
                              original: { amount: 1, unit: 'package' },
                              us: { amount: 1, unit: 'pkg' },
                            },
                            name: 'baking powder',
                            pantryItem: false,
                          },
                        ],
                      },
                    ],
                    cost: 1.43,
                    endDate: 1588896000,
                    startDate: 1588291200,
                  },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    aisles: Schema.Array(
                      Schema.Struct({
                        aisle: Schema.String.check(
                          Schema.makeFilter((input) => [...input].length >= 1, {
                            expected: 'a string of at least 1 character',
                          }),
                        ),
                        items: Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              aisle: Schema.String.check(
                                Schema.makeFilter((input) => [...input].length >= 1, {
                                  expected: 'a string of at least 1 character',
                                }),
                              ),
                              cost: Schema.Number,
                              id: Schema.Number.check(Schema.isInt()),
                              ingredientId: Schema.Number.check(Schema.isInt()),
                              measures: Schema.optionalKey(
                                Schema.Struct({
                                  metric: Schema.Struct({
                                    amount: Schema.Number,
                                    unit: Schema.String.check(
                                      Schema.makeFilter((input) => [...input].length >= 1, {
                                        expected: 'a string of at least 1 character',
                                      }),
                                    ),
                                  }),
                                  original: Schema.Struct({
                                    amount: Schema.Number,
                                    unit: Schema.String.check(
                                      Schema.makeFilter((input) => [...input].length >= 1, {
                                        expected: 'a string of at least 1 character',
                                      }),
                                    ),
                                  }),
                                  us: Schema.Struct({
                                    amount: Schema.Number,
                                    unit: Schema.String.check(
                                      Schema.makeFilter((input) => [...input].length >= 1, {
                                        expected: 'a string of at least 1 character',
                                      }),
                                    ),
                                  }),
                                }),
                              ),
                              name: Schema.String.check(
                                Schema.makeFilter((input) => [...input].length >= 1, {
                                  expected: 'a string of at least 1 character',
                                }),
                              ),
                              pantryItem: Schema.Boolean,
                            }),
                          ).check(Schema.isMinLength(0), Schema.isUnique()),
                        ),
                      }),
                    ).check(Schema.isMinLength(0), Schema.isUnique()),
                    cost: Schema.Number,
                    endDate: Schema.Number,
                    startDate: Schema.Number,
                  }).annotate({ description: '' }),
                ),
              ),
            },
          },
          description: 'Success',
          headers: {},
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary: 'Get Shopping List',
      tags: ['meal planning'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ username: Schema.String.annotate({ jsonSchemaExamples: ['dsky'] }) }),
      ),
    ),
    validator('query', Schema.toStandardSchemaV1(Schema.Struct({ hash: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/mealplanner/:username/shopping-list/items',
    describeRoute({
      deprecated: false,
      description: 'Add an item to the current shopping list of a user.',
      externalDocs: {
        description: 'Read entire docs',
        url: 'https://spoonacular.com/food-api/docs#Add-to-Shopping-List',
      },
      operationId: 'addToShoppingList',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: {
                    aisles: [
                      {
                        aisle: 'Baking',
                        items: [
                          {
                            aisle: 'Baking',
                            cost: 0.71,
                            id: 115388,
                            ingredientId: 18369,
                            measures: {
                              metric: { amount: 1, unit: 'pkg' },
                              original: { amount: 1, unit: 'package' },
                              us: { amount: 1, unit: 'pkg' },
                            },
                            name: 'baking powder',
                            pantryItem: false,
                          },
                        ],
                      },
                    ],
                    cost: 0.71,
                    endDate: 1588896000,
                    startDate: 1588291200,
                  },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    aisles: Schema.Array(
                      Schema.Struct({
                        aisle: Schema.String.check(
                          Schema.makeFilter((input) => [...input].length >= 1, {
                            expected: 'a string of at least 1 character',
                          }),
                        ),
                        items: Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              aisle: Schema.String.check(
                                Schema.makeFilter((input) => [...input].length >= 1, {
                                  expected: 'a string of at least 1 character',
                                }),
                              ),
                              cost: Schema.Number,
                              id: Schema.Number.check(Schema.isInt()),
                              ingredientId: Schema.Number.check(Schema.isInt()),
                              measures: Schema.optionalKey(
                                Schema.Struct({
                                  metric: Schema.Struct({
                                    amount: Schema.Number,
                                    unit: Schema.String.check(
                                      Schema.makeFilter((input) => [...input].length >= 1, {
                                        expected: 'a string of at least 1 character',
                                      }),
                                    ),
                                  }),
                                  original: Schema.Struct({
                                    amount: Schema.Number,
                                    unit: Schema.String.check(
                                      Schema.makeFilter((input) => [...input].length >= 1, {
                                        expected: 'a string of at least 1 character',
                                      }),
                                    ),
                                  }),
                                  us: Schema.Struct({
                                    amount: Schema.Number,
                                    unit: Schema.String.check(
                                      Schema.makeFilter((input) => [...input].length >= 1, {
                                        expected: 'a string of at least 1 character',
                                      }),
                                    ),
                                  }),
                                }),
                              ),
                              name: Schema.String.check(
                                Schema.makeFilter((input) => [...input].length >= 1, {
                                  expected: 'a string of at least 1 character',
                                }),
                              ),
                              pantryItem: Schema.Boolean,
                            }),
                          ).check(Schema.isMinLength(0), Schema.isUnique()),
                        ),
                      }),
                    ).check(Schema.isMinLength(0), Schema.isUnique()),
                    cost: Schema.Number,
                    endDate: Schema.Number,
                    startDate: Schema.Number,
                  }).annotate({ description: '' }),
                ),
              ),
            },
          },
          description: 'Success',
          headers: {},
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary: 'Add to Shopping List',
      tags: ['meal planning'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ username: Schema.String.annotate({ jsonSchemaExamples: ['dsky'] }) }),
      ),
    ),
    validator('query', Schema.toStandardSchemaV1(Schema.Struct({ hash: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          aisle: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          item: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          parse: Schema.Boolean,
        }).annotate({ description: '' }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/mealplanner/:username/shopping-list/items/:id',
    describeRoute({
      deprecated: false,
      description: 'Delete an item from the current shopping list of the user.',
      externalDocs: {
        description: 'Read entire docs',
        url: 'https://spoonacular.com/food-api/docs#Delete-from-Shopping-List',
      },
      operationId: 'deleteFromShoppingList',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))) },
          },
          description: 'Success',
          headers: {},
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary: 'Delete from Shopping List',
      tags: ['meal planning'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          username: Schema.String.annotate({ jsonSchemaExamples: ['dsky'] }),
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [15678] }),
        }),
      ),
    ),
    validator('query', Schema.toStandardSchemaV1(Schema.Struct({ hash: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/mealplanner/:username/shopping-list/:start-date/:end-date',
    describeRoute({
      deprecated: false,
      description:
        'Generate the shopping list for a user from the meal planner in a given time frame.',
      externalDocs: {
        description: 'Read entire docs',
        url: 'https://spoonacular.com/food-api/docs#Generate-Shopping-List',
      },
      operationId: 'generateShoppingList',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: {
                    aisles: [
                      {
                        aisle: 'Baking',
                        items: [
                          {
                            aisle: 'Baking',
                            cost: 0.71,
                            id: 115388,
                            ingredientId: 18369,
                            measures: {
                              metric: { amount: 1, unit: 'pkg' },
                              original: { amount: 1, unit: 'package' },
                              us: { amount: 1, unit: 'pkg' },
                            },
                            name: 'baking powder',
                            pantryItem: false,
                          },
                        ],
                      },
                    ],
                    cost: 0.71,
                    endDate: 1588896000,
                    startDate: 1588291200,
                  },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    aisles: Schema.Array(
                      Schema.Struct({
                        aisle: Schema.String.check(
                          Schema.makeFilter((input) => [...input].length >= 1, {
                            expected: 'a string of at least 1 character',
                          }),
                        ),
                        items: Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              aisle: Schema.String.check(
                                Schema.makeFilter((input) => [...input].length >= 1, {
                                  expected: 'a string of at least 1 character',
                                }),
                              ),
                              cost: Schema.Number,
                              id: Schema.Number.check(Schema.isInt()),
                              ingredientId: Schema.Number.check(Schema.isInt()),
                              measures: Schema.optionalKey(
                                Schema.Struct({
                                  metric: Schema.Struct({
                                    amount: Schema.Number,
                                    unit: Schema.String.check(
                                      Schema.makeFilter((input) => [...input].length >= 1, {
                                        expected: 'a string of at least 1 character',
                                      }),
                                    ),
                                  }),
                                  original: Schema.Struct({
                                    amount: Schema.Number,
                                    unit: Schema.String.check(
                                      Schema.makeFilter((input) => [...input].length >= 1, {
                                        expected: 'a string of at least 1 character',
                                      }),
                                    ),
                                  }),
                                  us: Schema.Struct({
                                    amount: Schema.Number,
                                    unit: Schema.String.check(
                                      Schema.makeFilter((input) => [...input].length >= 1, {
                                        expected: 'a string of at least 1 character',
                                      }),
                                    ),
                                  }),
                                }),
                              ),
                              name: Schema.String.check(
                                Schema.makeFilter((input) => [...input].length >= 1, {
                                  expected: 'a string of at least 1 character',
                                }),
                              ),
                              pantryItem: Schema.Boolean,
                            }),
                          ).check(Schema.isMinLength(0), Schema.isUnique()),
                        ),
                      }),
                    ).check(Schema.isMinLength(0), Schema.isUnique()),
                    cost: Schema.Number,
                    endDate: Schema.Number,
                    startDate: Schema.Number,
                  }).annotate({ description: '' }),
                ),
              ),
            },
          },
          description: 'Success',
          headers: {},
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary: 'Generate Shopping List',
      tags: ['meal planning'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          username: Schema.String.annotate({ jsonSchemaExamples: ['dsky'] }),
          'start-date': Schema.String.annotate({ jsonSchemaExamples: ['2020-06-01'] }),
          'end-date': Schema.String.annotate({ jsonSchemaExamples: ['2020-06-07'] }),
        }),
      ),
    ),
    validator('query', Schema.toStandardSchemaV1(Schema.Struct({ hash: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mealplanner/:username/templates',
    describeRoute({
      deprecated: false,
      description: 'Get meal plan templates from user or public ones.',
      externalDocs: {
        description: 'Read entire docs',
        url: 'https://spoonacular.com/food-api/docs#Get-Meal-Plan-Templates',
      },
      operationId: 'getMealPlanTemplates',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: {
                    templates: [
                      { id: 37, name: 'Busy Work Week' },
                      { id: 480, name: 'Keto Meal Plan' },
                      { id: 120, name: 'Not-So-Strict Paleo Meal Plan' },
                      { id: 451, name: 'Week 1 Meal Plan' },
                      { id: 581, name: 'Whole30 Meal Plan' },
                    ],
                  },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    templates: Schema.Array(
                      Schema.Struct({
                        id: Schema.Number.check(Schema.isInt()),
                        name: Schema.String.check(
                          Schema.makeFilter((input) => [...input].length >= 1, {
                            expected: 'a string of at least 1 character',
                          }),
                        ),
                      }),
                    ).check(Schema.isMinLength(0), Schema.isUnique()),
                  }).annotate({ description: '' }),
                ),
              ),
            },
          },
          description: 'Success',
          headers: {},
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary: 'Get Meal Plan Templates',
      tags: ['meal planning'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ username: Schema.String.annotate({ jsonSchemaExamples: ['dsky'] }) }),
      ),
    ),
    validator('query', Schema.toStandardSchemaV1(Schema.Struct({ hash: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/mealplanner/:username/templates',
    describeRoute({
      deprecated: false,
      description: 'Add a meal plan template for a user.',
      externalDocs: {
        description: 'Read entire docs',
        url: 'https://spoonacular.com/food-api/docs#Add-Meal-Plan-Template',
      },
      operationId: 'addMealPlanTemplate',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: {
                    items: [
                      {
                        day: 1,
                        position: 0,
                        slot: 1,
                        type: 'RECIPE',
                        value: {
                          id: 296213,
                          imageType: 'jpg',
                          servings: 2,
                          title: 'Spinach Salad with Roasted Vegetables and Spiced Chickpea',
                        },
                      },
                      {
                        day: 2,
                        position: 0,
                        slot: 1,
                        type: 'PRODUCT',
                        value: {
                          id: 183433,
                          imageType: 'jpg',
                          servings: 1,
                          title: 'Ahold Lasagna with Meat Sauce',
                        },
                      },
                      {
                        day: 3,
                        position: 0,
                        slot: 1,
                        type: 'MENU_ITEM',
                        value: {
                          id: 378557,
                          imageType: 'png',
                          servings: 1,
                          title: 'Pizza 73 BBQ Steak Pizza, 9',
                        },
                      },
                      {
                        day: 4,
                        position: 0,
                        slot: 1,
                        type: 'CUSTOM_FOOD',
                        value: {
                          id: 348,
                          image: 'https://spoonacular.com/cdn/ingredients_100x100/cashews.jpg',
                          servings: 1,
                          title: 'Aldi Spicy Cashews - 30g',
                        },
                      },
                      {
                        day: 5,
                        position: 0,
                        slot: 1,
                        type: 'INGREDIENTS',
                        value: {
                          ingredients: [
                            { name: '1 banana' },
                            {
                              amount: '1',
                              image:
                                'https://spoonacular.com/cdn/ingredients_100x100/brewed-coffee.jpg',
                              name: 'coffee',
                              unit: 'cup',
                            },
                          ],
                        },
                      },
                    ],
                    name: 'My new meal plan template',
                    publishAsPublic: false,
                  },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    items: Schema.Array(
                      Schema.Struct({
                        day: Schema.Number.check(Schema.isInt()),
                        position: Schema.Number.check(Schema.isInt()),
                        slot: Schema.Number.check(Schema.isInt()),
                        type: Schema.String.check(
                          Schema.makeFilter((input) => [...input].length >= 1, {
                            expected: 'a string of at least 1 character',
                          }),
                        ),
                        value: Schema.optionalKey(
                          Schema.Struct({
                            id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                            imageType: Schema.optionalKey(
                              Schema.String.check(
                                Schema.makeFilter((input) => [...input].length >= 1, {
                                  expected: 'a string of at least 1 character',
                                }),
                              ),
                            ),
                            servings: Schema.optionalKey(Schema.Number),
                            title: Schema.optionalKey(
                              Schema.String.check(
                                Schema.makeFilter((input) => [...input].length >= 1, {
                                  expected: 'a string of at least 1 character',
                                }),
                              ),
                            ),
                          }),
                        ),
                      }),
                    ).check(Schema.isMinLength(1), Schema.isUnique()),
                    name: Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 1, {
                        expected: 'a string of at least 1 character',
                      }),
                    ),
                    publishAsPublic: Schema.Boolean,
                  }).annotate({ description: '' }),
                ),
              ),
            },
          },
          description: 'Success',
          headers: {},
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary: 'Add Meal Plan Template',
      tags: ['meal planning'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ username: Schema.String.annotate({ jsonSchemaExamples: ['dsky'] }) }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ hash: Schema.String.annotate({ jsonSchemaExamples: ['4b5v4398573406'] }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mealplanner/:username/templates/:id',
    describeRoute({
      deprecated: false,
      description: 'Get information about a meal plan template.',
      externalDocs: {
        description: 'Read entire docs',
        url: 'https://spoonacular.com/food-api/docs#Get-Meal-Plan-Template',
      },
      operationId: 'getMealPlanTemplate',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: {
                    days: [
                      {
                        day: '1',
                        items: [
                          {
                            id: 2403,
                            position: 0,
                            slot: 1,
                            type: 'RECIPE',
                            value: {
                              id: 630657,
                              imageType: 'jpg',
                              title: 'Double Chocolate Protein Cookies',
                            },
                          },
                          {
                            id: 2404,
                            position: 0,
                            slot: 1,
                            type: 'INGREDIENTS',
                            value: {
                              id: 785,
                              imageType: 'jpg',
                              ingredients: [
                                {
                                  amount: 1,
                                  image:
                                    'https://spoonacular.com/cdn/ingredients_100x100/orange.jpg',
                                  name: 'orange',
                                  unit: '',
                                },
                              ],
                              name: '',
                              servings: '1',
                              title: 'orange',
                            },
                          },
                          {
                            id: 2405,
                            position: 0,
                            slot: 2,
                            type: 'RECIPE',
                            value: {
                              id: 296213,
                              imageType: 'jpg',
                              title: 'Spinach Salad with Roasted Vegetables and Spiced Chickpea',
                            },
                          },
                          {
                            id: 2406,
                            position: 0,
                            slot: 3,
                            type: 'RECIPE',
                            value: {
                              id: 237677,
                              imageType: 'jpg',
                              title: 'Chicken Parmesan with Spaghetti',
                            },
                          },
                          {
                            id: 2407,
                            position: 0,
                            slot: 3,
                            type: 'INGREDIENTS',
                            value: {
                              id: 787,
                              imageType: 'jpg',
                              ingredients: [
                                {
                                  amount: 1,
                                  image:
                                    'https://spoonacular.com/cdn/ingredients_100x100/broccoli.jpg',
                                  name: 'broccoli',
                                  unit: 'cup',
                                },
                              ],
                              name: '',
                              servings: '1',
                              title: 'broccoli',
                            },
                          },
                          {
                            id: 2408,
                            position: 0,
                            slot: 3,
                            type: 'PRODUCT',
                            value: { id: 146191, imageType: 'jpg', title: 'Lindt Dark Chocolate' },
                          },
                        ],
                        nutritionSummary: {
                          nutrients: [
                            { amount: 1293, name: 'Calories', percentDailyNeeds: 65, unit: 'cal' },
                            { amount: 65, name: 'Fat', percentDailyNeeds: 100, unit: 'g' },
                            {
                              amount: 102,
                              name: 'Carbohydrates',
                              percentDailyNeeds: 34,
                              unit: 'g',
                            },
                            { amount: 83, name: 'Protein', percentDailyNeeds: 166, unit: 'g' },
                          ],
                        },
                        nutritionSummaryBreakfast: {
                          nutrients: [
                            { amount: 132, name: 'Calories', percentDailyNeeds: 7, unit: 'cal' },
                            { amount: 3, name: 'Fat', percentDailyNeeds: 4, unit: 'g' },
                            { amount: 25, name: 'Carbohydrates', percentDailyNeeds: 8, unit: 'g' },
                            { amount: 3, name: 'Protein', percentDailyNeeds: 5, unit: 'g' },
                          ],
                        },
                        nutritionSummaryDinner: {
                          nutrients: [
                            { amount: 706, name: 'Calories', percentDailyNeeds: 35, unit: 'cal' },
                            { amount: 29, name: 'Fat', percentDailyNeeds: 45, unit: 'g' },
                            { amount: 76, name: 'Carbohydrates', percentDailyNeeds: 25, unit: 'g' },
                            { amount: 46, name: 'Protein', percentDailyNeeds: 91, unit: 'g' },
                          ],
                        },
                        nutritionSummaryLunch: {
                          nutrients: [
                            { amount: 455, name: 'Calories', percentDailyNeeds: 23, unit: 'cal' },
                            { amount: 34, name: 'Fat', percentDailyNeeds: 52, unit: 'g' },
                            { amount: 1, name: 'Carbohydrates', percentDailyNeeds: 0, unit: 'g' },
                            { amount: 35, name: 'Protein', percentDailyNeeds: 70, unit: 'g' },
                          ],
                        },
                      },
                      {
                        day: '2',
                        items: [
                          {
                            id: 2409,
                            position: 0,
                            slot: 1,
                            type: 'PRODUCT',
                            value: { id: 101999, imageType: 'jpg', title: 'Greek Gods Yogurt' },
                          },
                          {
                            id: 2410,
                            position: 0,
                            slot: 1,
                            type: 'INGREDIENTS',
                            value: {
                              id: 457,
                              imageType: 'jpg',
                              ingredients: [
                                {
                                  amount: 1,
                                  image:
                                    'https://spoonacular.com/cdn/ingredients_100x100/berries-mixed.jpg',
                                  name: 'berries',
                                  unit: 'cup',
                                },
                              ],
                              name: '',
                              servings: '1',
                              title: 'berries',
                            },
                          },
                          {
                            id: 2411,
                            position: 0,
                            slot: 2,
                            type: 'RECIPE',
                            value: {
                              id: 516377,
                              imageType: 'jpg',
                              title: 'Southwest Quinoa Salad',
                            },
                          },
                          {
                            id: 2412,
                            position: 0,
                            slot: 3,
                            type: 'RECIPE',
                            value: {
                              id: 247683,
                              imageType: 'jpg',
                              title: 'Pesto Caprese Omelette',
                            },
                          },
                          {
                            id: 2413,
                            position: 0,
                            slot: 3,
                            type: 'RECIPE',
                            value: {
                              id: 484337,
                              imageType: 'jpg',
                              title: 'One Ingredient Banana Ice Cream',
                            },
                          },
                        ],
                        nutritionSummary: {
                          nutrients: [
                            { amount: 1386, name: 'Calories', percentDailyNeeds: 69, unit: 'cal' },
                            { amount: 66, name: 'Fat', percentDailyNeeds: 102, unit: 'g' },
                            {
                              amount: 162,
                              name: 'Carbohydrates',
                              percentDailyNeeds: 54,
                              unit: 'g',
                            },
                            { amount: 48, name: 'Protein', percentDailyNeeds: 96, unit: 'g' },
                          ],
                        },
                        nutritionSummaryBreakfast: {
                          nutrients: [
                            { amount: 239, name: 'Calories', percentDailyNeeds: 12, unit: 'cal' },
                            { amount: 11, name: 'Fat', percentDailyNeeds: 17, unit: 'g' },
                            { amount: 34, name: 'Carbohydrates', percentDailyNeeds: 11, unit: 'g' },
                            { amount: 5, name: 'Protein', percentDailyNeeds: 9, unit: 'g' },
                          ],
                        },
                        nutritionSummaryDinner: {
                          nutrients: [
                            { amount: 414, name: 'Calories', percentDailyNeeds: 21, unit: 'cal' },
                            { amount: 22, name: 'Fat', percentDailyNeeds: 33, unit: 'g' },
                            { amount: 37, name: 'Carbohydrates', percentDailyNeeds: 12, unit: 'g' },
                            { amount: 21, name: 'Protein', percentDailyNeeds: 43, unit: 'g' },
                          ],
                        },
                        nutritionSummaryLunch: {
                          nutrients: [
                            { amount: 732, name: 'Calories', percentDailyNeeds: 37, unit: 'cal' },
                            { amount: 33, name: 'Fat', percentDailyNeeds: 51, unit: 'g' },
                            { amount: 91, name: 'Carbohydrates', percentDailyNeeds: 30, unit: 'g' },
                            { amount: 22, name: 'Protein', percentDailyNeeds: 44, unit: 'g' },
                          ],
                        },
                      },
                      {
                        day: '3',
                        items: [
                          {
                            id: 2414,
                            position: 0,
                            slot: 1,
                            type: 'RECIPE',
                            value: {
                              id: 157259,
                              imageType: 'jpg',
                              title: 'Cocoa Protein Pancakes',
                            },
                          },
                          {
                            id: 2415,
                            position: 0,
                            slot: 1,
                            type: 'INGREDIENTS',
                            value: {
                              id: 878,
                              imageType: 'jpg',
                              ingredients: [
                                {
                                  amount: 1,
                                  image:
                                    'https://spoonacular.com/cdn/ingredients_100x100/orange.jpg',
                                  name: 'orange',
                                  unit: '',
                                },
                              ],
                              name: '',
                              servings: '1',
                              title: 'orange',
                            },
                          },
                          {
                            id: 2416,
                            position: 0,
                            slot: 2,
                            type: 'RECIPE',
                            value: { id: 535856, imageType: 'jpg', title: 'BLT Chopped Salad' },
                          },
                          {
                            id: 2417,
                            position: 0,
                            slot: 2,
                            type: 'PRODUCT',
                            value: {
                              id: 71144,
                              imageType: 'jpg',
                              title:
                                'Kind Plus Fruit & Nut Bar - Almond Walnut Macadamia with Peanuts Plus Protein',
                            },
                          },
                          {
                            id: 2418,
                            position: 0,
                            slot: 3,
                            type: 'RECIPE',
                            value: {
                              id: 519197,
                              imageType: 'png',
                              title: 'Zesty Sriracha Shrimp and Quinoa',
                            },
                          },
                          {
                            id: 2419,
                            position: 0,
                            slot: 3,
                            type: 'PRODUCT',
                            value: {
                              id: 163427,
                              imageType: 'jpg',
                              title: 'Green Giant Valley Fresh Steamers - Select Sugar Snap Peas',
                            },
                          },
                          {
                            id: 2420,
                            position: 0,
                            slot: 3,
                            type: 'PRODUCT',
                            value: { id: 146191, imageType: 'jpg', title: 'Lindt Dark Chocolate' },
                          },
                        ],
                        nutritionSummary: {
                          nutrients: [
                            { amount: 1589, name: 'Calories', percentDailyNeeds: 79, unit: 'cal' },
                            { amount: 77, name: 'Fat', percentDailyNeeds: 118, unit: 'g' },
                            {
                              amount: 158,
                              name: 'Carbohydrates',
                              percentDailyNeeds: 53,
                              unit: 'g',
                            },
                            { amount: 84, name: 'Protein', percentDailyNeeds: 168, unit: 'g' },
                          ],
                        },
                        nutritionSummaryBreakfast: {
                          nutrients: [
                            { amount: 472, name: 'Calories', percentDailyNeeds: 24, unit: 'cal' },
                            { amount: 14, name: 'Fat', percentDailyNeeds: 21, unit: 'g' },
                            { amount: 62, name: 'Carbohydrates', percentDailyNeeds: 21, unit: 'g' },
                            { amount: 27, name: 'Protein', percentDailyNeeds: 54, unit: 'g' },
                          ],
                        },
                        nutritionSummaryDinner: {
                          nutrients: [
                            { amount: 549, name: 'Calories', percentDailyNeeds: 27, unit: 'cal' },
                            { amount: 18, name: 'Fat', percentDailyNeeds: 27, unit: 'g' },
                            { amount: 65, name: 'Carbohydrates', percentDailyNeeds: 22, unit: 'g' },
                            { amount: 39, name: 'Protein', percentDailyNeeds: 78, unit: 'g' },
                          ],
                        },
                        nutritionSummaryLunch: {
                          nutrients: [
                            { amount: 568, name: 'Calories', percentDailyNeeds: 28, unit: 'cal' },
                            { amount: 45, name: 'Fat', percentDailyNeeds: 69, unit: 'g' },
                            { amount: 31, name: 'Carbohydrates', percentDailyNeeds: 10, unit: 'g' },
                            { amount: 18, name: 'Protein', percentDailyNeeds: 36, unit: 'g' },
                          ],
                        },
                      },
                      {
                        day: '4',
                        items: [
                          {
                            id: 2421,
                            position: 0,
                            slot: 1,
                            type: 'PRODUCT',
                            value: { id: 101999, imageType: 'jpg', title: 'Greek Gods Yogurt' },
                          },
                          {
                            id: 2422,
                            position: 0,
                            slot: 1,
                            type: 'INGREDIENTS',
                            value: {
                              id: 877,
                              imageType: 'jpg',
                              ingredients: [
                                {
                                  amount: 1,
                                  image:
                                    'https://spoonacular.com/cdn/ingredients_100x100/berries-mixed.jpg',
                                  name: 'berries',
                                  unit: 'cup',
                                },
                              ],
                              name: '',
                              servings: '1',
                              title: 'berries',
                            },
                          },
                          {
                            id: 2423,
                            position: 0,
                            slot: 2,
                            type: 'RECIPE',
                            value: {
                              id: 535563,
                              imageType: 'jpg',
                              title: 'Black Bean Quinoa Salad',
                            },
                          },
                          {
                            id: 2424,
                            position: 0,
                            slot: 3,
                            type: 'RECIPE',
                            value: {
                              id: 622598,
                              imageType: 'jpg',
                              title: 'Pittata - Pizza Frittata',
                            },
                          },
                          {
                            id: 2425,
                            position: 0,
                            slot: 3,
                            type: 'RECIPE',
                            value: {
                              id: 484337,
                              imageType: 'jpg',
                              title: 'One Ingredient Banana Ice Cream',
                            },
                          },
                        ],
                        nutritionSummary: {
                          nutrients: [
                            { amount: 1343, name: 'Calories', percentDailyNeeds: 67, unit: 'cal' },
                            { amount: 70, name: 'Fat', percentDailyNeeds: 108, unit: 'g' },
                            {
                              amount: 123,
                              name: 'Carbohydrates',
                              percentDailyNeeds: 41,
                              unit: 'g',
                            },
                            { amount: 61, name: 'Protein', percentDailyNeeds: 122, unit: 'g' },
                          ],
                        },
                        nutritionSummaryBreakfast: {
                          nutrients: [
                            { amount: 239, name: 'Calories', percentDailyNeeds: 12, unit: 'cal' },
                            { amount: 11, name: 'Fat', percentDailyNeeds: 17, unit: 'g' },
                            { amount: 34, name: 'Carbohydrates', percentDailyNeeds: 11, unit: 'g' },
                            { amount: 5, name: 'Protein', percentDailyNeeds: 9, unit: 'g' },
                          ],
                        },
                        nutritionSummaryDinner: {
                          nutrients: [
                            { amount: 698, name: 'Calories', percentDailyNeeds: 35, unit: 'cal' },
                            { amount: 43, name: 'Fat', percentDailyNeeds: 66, unit: 'g' },
                            { amount: 34, name: 'Carbohydrates', percentDailyNeeds: 11, unit: 'g' },
                            { amount: 46, name: 'Protein', percentDailyNeeds: 92, unit: 'g' },
                          ],
                        },
                        nutritionSummaryLunch: {
                          nutrients: [
                            { amount: 406, name: 'Calories', percentDailyNeeds: 20, unit: 'cal' },
                            { amount: 17, name: 'Fat', percentDailyNeeds: 26, unit: 'g' },
                            { amount: 56, name: 'Carbohydrates', percentDailyNeeds: 19, unit: 'g' },
                            { amount: 10, name: 'Protein', percentDailyNeeds: 21, unit: 'g' },
                          ],
                        },
                      },
                      {
                        day: '5',
                        items: [
                          {
                            id: 2426,
                            position: 0,
                            slot: 1,
                            type: 'PRODUCT',
                            value: {
                              id: 71144,
                              imageType: 'jpg',
                              title:
                                'Kind Plus Fruit & Nut Bar - Almond Walnut Macadamia with Peanuts Plus Protein',
                            },
                          },
                          {
                            id: 2427,
                            position: 0,
                            slot: 1,
                            type: 'INGREDIENTS',
                            value: {
                              id: 877,
                              imageType: 'jpg',
                              ingredients: [
                                {
                                  amount: 1,
                                  image:
                                    'https://spoonacular.com/cdn/ingredients_100x100/bananas.jpg',
                                  name: 'banana',
                                  unit: '',
                                },
                              ],
                              name: '',
                              servings: '1',
                              title: 'banana',
                            },
                          },
                          {
                            id: 2428,
                            position: 0,
                            slot: 2,
                            type: 'RECIPE',
                            value: {
                              id: 296213,
                              imageType: 'jpg',
                              title: 'Spinach Salad with Roasted Vegetables and Spiced Chickpea',
                            },
                          },
                          {
                            id: 2429,
                            position: 0,
                            slot: 3,
                            type: 'RECIPE',
                            value: { id: 497301, imageType: 'jpg', title: 'Shrimp Scampi' },
                          },
                          {
                            id: 2430,
                            position: 0,
                            slot: 3,
                            type: 'RECIPE',
                            value: {
                              id: 581021,
                              imageType: 'jpg',
                              title: 'Black Bean Brownies: Fudgy Fun',
                            },
                          },
                        ],
                        nutritionSummary: {
                          nutrients: [
                            { amount: 1247, name: 'Calories', percentDailyNeeds: 62, unit: 'cal' },
                            { amount: 61, name: 'Fat', percentDailyNeeds: 95, unit: 'g' },
                            {
                              amount: 103,
                              name: 'Carbohydrates',
                              percentDailyNeeds: 34,
                              unit: 'g',
                            },
                            { amount: 78, name: 'Protein', percentDailyNeeds: 156, unit: 'g' },
                          ],
                        },
                        nutritionSummaryBreakfast: {
                          nutrients: [
                            { amount: 295, name: 'Calories', percentDailyNeeds: 15, unit: 'cal' },
                            { amount: 12, name: 'Fat', percentDailyNeeds: 19, unit: 'g' },
                            { amount: 42, name: 'Carbohydrates', percentDailyNeeds: 14, unit: 'g' },
                            { amount: 11, name: 'Protein', percentDailyNeeds: 23, unit: 'g' },
                          ],
                        },
                        nutritionSummaryDinner: {
                          nutrients: [
                            { amount: 497, name: 'Calories', percentDailyNeeds: 25, unit: 'cal' },
                            { amount: 15, name: 'Fat', percentDailyNeeds: 24, unit: 'g' },
                            { amount: 60, name: 'Carbohydrates', percentDailyNeeds: 20, unit: 'g' },
                            { amount: 32, name: 'Protein', percentDailyNeeds: 63, unit: 'g' },
                          ],
                        },
                        nutritionSummaryLunch: {
                          nutrients: [
                            { amount: 455, name: 'Calories', percentDailyNeeds: 23, unit: 'cal' },
                            { amount: 34, name: 'Fat', percentDailyNeeds: 52, unit: 'g' },
                            { amount: 1, name: 'Carbohydrates', percentDailyNeeds: 0, unit: 'g' },
                            { amount: 35, name: 'Protein', percentDailyNeeds: 70, unit: 'g' },
                          ],
                        },
                      },
                      {
                        day: '6',
                        items: [
                          {
                            id: 2431,
                            position: 0,
                            slot: 1,
                            type: 'RECIPE',
                            value: {
                              id: 157259,
                              imageType: 'jpg',
                              title: 'Cocoa Protein Pancakes',
                            },
                          },
                          {
                            id: 2432,
                            position: 0,
                            slot: 1,
                            type: 'INGREDIENTS',
                            value: {
                              id: 877,
                              imageType: 'jpg',
                              ingredients: [
                                {
                                  amount: 1,
                                  image:
                                    'https://spoonacular.com/cdn/ingredients_100x100/berries-mixed.jpg',
                                  name: 'berries',
                                  unit: 'cup',
                                },
                              ],
                              name: '',
                              servings: '1',
                              title: 'berries',
                            },
                          },
                          {
                            id: 2433,
                            position: 0,
                            slot: 2,
                            type: 'RECIPE',
                            value: { id: 535856, imageType: 'jpg', title: 'BLT Chopped Salad' },
                          },
                          {
                            id: 2434,
                            position: 0,
                            slot: 3,
                            type: 'RECIPE',
                            value: {
                              id: 149425,
                              imageType: 'jpg',
                              title: 'Herb and Cheddar Cordon Bleu',
                            },
                          },
                          {
                            id: 2435,
                            position: 0,
                            slot: 3,
                            type: 'INGREDIENTS',
                            value: {
                              id: 877,
                              imageType: 'jpg',
                              ingredients: [
                                {
                                  amount: 1,
                                  image:
                                    'https://spoonacular.com/cdn/ingredients_100x100/brussels-sprouts.jpg',
                                  name: 'brussels sprouts',
                                  unit: 'cup',
                                },
                              ],
                              name: '',
                              servings: '1',
                              title: 'sprouts',
                            },
                          },
                          {
                            id: 2436,
                            position: 0,
                            slot: 3,
                            type: 'INGREDIENTS',
                            value: {
                              id: 877,
                              imageType: 'jpg',
                              ingredients: [
                                {
                                  amount: 5,
                                  image:
                                    'https://spoonacular.com/cdn/ingredients_100x100/white-wine.jpg',
                                  name: 'wine',
                                  unit: 'ounces',
                                },
                              ],
                              name: '',
                              servings: '1',
                              title: 'wine',
                            },
                          },
                        ],
                        nutritionSummary: {
                          nutrients: [
                            { amount: 1683, name: 'Calories', percentDailyNeeds: 84, unit: 'cal' },
                            { amount: 68, name: 'Fat', percentDailyNeeds: 105, unit: 'g' },
                            {
                              amount: 139,
                              name: 'Carbohydrates',
                              percentDailyNeeds: 46,
                              unit: 'g',
                            },
                            { amount: 106, name: 'Protein', percentDailyNeeds: 212, unit: 'g' },
                          ],
                        },
                        nutritionSummaryBreakfast: {
                          nutrients: [
                            { amount: 490, name: 'Calories', percentDailyNeeds: 24, unit: 'cal' },
                            { amount: 15, name: 'Fat', percentDailyNeeds: 23, unit: 'g' },
                            { amount: 65, name: 'Carbohydrates', percentDailyNeeds: 22, unit: 'g' },
                            { amount: 26, name: 'Protein', percentDailyNeeds: 53, unit: 'g' },
                          ],
                        },
                        nutritionSummaryDinner: {
                          nutrients: [
                            { amount: 816, name: 'Calories', percentDailyNeeds: 41, unit: 'cal' },
                            { amount: 21, name: 'Fat', percentDailyNeeds: 32, unit: 'g' },
                            { amount: 58, name: 'Carbohydrates', percentDailyNeeds: 19, unit: 'g' },
                            { amount: 72, name: 'Protein', percentDailyNeeds: 144, unit: 'g' },
                          ],
                        },
                        nutritionSummaryLunch: {
                          nutrients: [
                            { amount: 378, name: 'Calories', percentDailyNeeds: 19, unit: 'cal' },
                            { amount: 33, name: 'Fat', percentDailyNeeds: 51, unit: 'g' },
                            { amount: 16, name: 'Carbohydrates', percentDailyNeeds: 5, unit: 'g' },
                            { amount: 8, name: 'Protein', percentDailyNeeds: 16, unit: 'g' },
                          ],
                        },
                      },
                      {
                        day: '7',
                        items: [
                          {
                            id: 2437,
                            position: 0,
                            slot: 1,
                            type: 'RECIPE',
                            value: {
                              id: 619085,
                              imageType: 'jpg',
                              title:
                                'Protein Packed Healthy French Toast with Chocolate and Peanut Butter {Super Simple, Whole Wheat}',
                            },
                          },
                          {
                            id: 2438,
                            position: 0,
                            slot: 1,
                            type: 'INGREDIENTS',
                            value: {
                              id: 877,
                              imageType: 'jpg',
                              ingredients: [
                                {
                                  amount: 1,
                                  image:
                                    'https://spoonacular.com/cdn/ingredients_100x100/orange.jpg',
                                  name: 'orange',
                                  unit: '',
                                },
                              ],
                              name: '',
                              servings: '1',
                              title: 'orange',
                            },
                          },
                          {
                            id: 2439,
                            position: 0,
                            slot: 2,
                            type: 'RECIPE',
                            value: {
                              id: 535563,
                              imageType: 'jpg',
                              title: 'Black Bean Quinoa Salad',
                            },
                          },
                          {
                            id: 2440,
                            position: 0,
                            slot: 3,
                            type: 'RECIPE',
                            value: {
                              id: 590570,
                              imageType: 'jpg',
                              title: 'Asian Beef Lettuce Wraps',
                            },
                          },
                          {
                            id: 2441,
                            position: 0,
                            slot: 3,
                            type: 'PRODUCT',
                            value: { id: 146191, imageType: 'jpg', title: 'Lindt Dark Chocolate' },
                          },
                        ],
                        nutritionSummary: {
                          nutrients: [
                            { amount: 1442, name: 'Calories', percentDailyNeeds: 72, unit: 'cal' },
                            { amount: 69, name: 'Fat', percentDailyNeeds: 106, unit: 'g' },
                            {
                              amount: 147,
                              name: 'Carbohydrates',
                              percentDailyNeeds: 49,
                              unit: 'g',
                            },
                            { amount: 73, name: 'Protein', percentDailyNeeds: 147, unit: 'g' },
                          ],
                        },
                        nutritionSummaryBreakfast: {
                          nutrients: [
                            { amount: 444, name: 'Calories', percentDailyNeeds: 22, unit: 'cal' },
                            { amount: 12, name: 'Fat', percentDailyNeeds: 19, unit: 'g' },
                            { amount: 51, name: 'Carbohydrates', percentDailyNeeds: 17, unit: 'g' },
                            { amount: 38, name: 'Protein', percentDailyNeeds: 76, unit: 'g' },
                          ],
                        },
                        nutritionSummaryDinner: {
                          nutrients: [
                            { amount: 593, name: 'Calories', percentDailyNeeds: 30, unit: 'cal' },
                            { amount: 40, name: 'Fat', percentDailyNeeds: 62, unit: 'g' },
                            { amount: 41, name: 'Carbohydrates', percentDailyNeeds: 14, unit: 'g' },
                            { amount: 25, name: 'Protein', percentDailyNeeds: 50, unit: 'g' },
                          ],
                        },
                        nutritionSummaryLunch: {
                          nutrients: [
                            { amount: 406, name: 'Calories', percentDailyNeeds: 20, unit: 'cal' },
                            { amount: 17, name: 'Fat', percentDailyNeeds: 26, unit: 'g' },
                            { amount: 56, name: 'Carbohydrates', percentDailyNeeds: 19, unit: 'g' },
                            { amount: 10, name: 'Protein', percentDailyNeeds: 21, unit: 'g' },
                          ],
                        },
                      },
                    ],
                    id: 128,
                    name: '1500 Calorie Meal Plan',
                  },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    days: Schema.Array(
                      Schema.Struct({
                        day: Schema.String.check(
                          Schema.makeFilter((input) => [...input].length >= 1, {
                            expected: 'a string of at least 1 character',
                          }),
                        ),
                        items: Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              id: Schema.Number.check(Schema.isInt()),
                              position: Schema.Number.check(Schema.isInt()),
                              slot: Schema.Number.check(Schema.isInt()),
                              type: Schema.String.check(
                                Schema.makeFilter((input) => [...input].length >= 1, {
                                  expected: 'a string of at least 1 character',
                                }),
                              ),
                              value: Schema.optionalKey(
                                Schema.Struct({
                                  id: Schema.Number,
                                  imageType: Schema.String.check(
                                    Schema.makeFilter((input) => [...input].length >= 1, {
                                      expected: 'a string of at least 1 character',
                                    }),
                                  ),
                                  title: Schema.String.check(
                                    Schema.makeFilter((input) => [...input].length >= 1, {
                                      expected: 'a string of at least 1 character',
                                    }),
                                  ),
                                }),
                              ),
                            }),
                          ).check(Schema.isMinLength(0), Schema.isUnique()),
                        ),
                        nutritionSummary: Schema.optionalKey(
                          Schema.Struct({
                            nutrients: Schema.Array(
                              Schema.Struct({
                                amount: Schema.Number,
                                name: Schema.String.check(
                                  Schema.makeFilter((input) => [...input].length >= 1, {
                                    expected: 'a string of at least 1 character',
                                  }),
                                ),
                                percentDailyNeeds: Schema.Number,
                                unit: Schema.String.check(
                                  Schema.makeFilter((input) => [...input].length >= 1, {
                                    expected: 'a string of at least 1 character',
                                  }),
                                ),
                              }),
                            ).check(Schema.isMinLength(0), Schema.isUnique()),
                          }),
                        ),
                        nutritionSummaryBreakfast: Schema.optionalKey(
                          Schema.Struct({
                            nutrients: Schema.Array(
                              Schema.Struct({
                                amount: Schema.Number,
                                name: Schema.String.check(
                                  Schema.makeFilter((input) => [...input].length >= 1, {
                                    expected: 'a string of at least 1 character',
                                  }),
                                ),
                                percentDailyNeeds: Schema.Number,
                                unit: Schema.String.check(
                                  Schema.makeFilter((input) => [...input].length >= 1, {
                                    expected: 'a string of at least 1 character',
                                  }),
                                ),
                              }),
                            ).check(Schema.isMinLength(0), Schema.isUnique()),
                          }),
                        ),
                        nutritionSummaryDinner: Schema.optionalKey(
                          Schema.Struct({
                            nutrients: Schema.Array(
                              Schema.Struct({
                                amount: Schema.Number,
                                name: Schema.String.check(
                                  Schema.makeFilter((input) => [...input].length >= 1, {
                                    expected: 'a string of at least 1 character',
                                  }),
                                ),
                                percentDailyNeeds: Schema.Number,
                                unit: Schema.String.check(
                                  Schema.makeFilter((input) => [...input].length >= 1, {
                                    expected: 'a string of at least 1 character',
                                  }),
                                ),
                              }),
                            ).check(Schema.isMinLength(0), Schema.isUnique()),
                          }),
                        ),
                        nutritionSummaryLunch: Schema.optionalKey(
                          Schema.Struct({
                            nutrients: Schema.Array(
                              Schema.Struct({
                                amount: Schema.Number,
                                name: Schema.String.check(
                                  Schema.makeFilter((input) => [...input].length >= 1, {
                                    expected: 'a string of at least 1 character',
                                  }),
                                ),
                                percentDailyNeeds: Schema.Number,
                                unit: Schema.String.check(
                                  Schema.makeFilter((input) => [...input].length >= 1, {
                                    expected: 'a string of at least 1 character',
                                  }),
                                ),
                              }),
                            ).check(Schema.isMinLength(0), Schema.isUnique()),
                          }),
                        ),
                      }),
                    ).check(Schema.isMinLength(0), Schema.isUnique()),
                    id: Schema.Number.check(Schema.isInt()),
                    name: Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 1, {
                        expected: 'a string of at least 1 character',
                      }),
                    ),
                  }).annotate({ description: '' }),
                ),
              ),
            },
          },
          description: 'Success',
          headers: {},
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary: 'Get Meal Plan Template',
      tags: ['meal planning'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          username: Schema.String.annotate({ jsonSchemaExamples: ['dsky'] }),
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [15678] }),
        }),
      ),
    ),
    validator('query', Schema.toStandardSchemaV1(Schema.Struct({ hash: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/mealplanner/:username/templates/:id',
    describeRoute({
      deprecated: false,
      description: 'Delete a meal plan template for a user.',
      externalDocs: {
        description: 'Read entire docs',
        url: 'https://spoonacular.com/food-api/docs#Delete-Meal-Plan-Template',
      },
      operationId: 'deleteMealPlanTemplate',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))) },
          },
          description: 'Success',
          headers: {},
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary: 'Delete Meal Plan Template',
      tags: ['meal planning'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          username: Schema.String.annotate({ jsonSchemaExamples: ['dsky'] }),
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .annotate({ jsonSchemaExamples: [15678] }),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ hash: Schema.String.annotate({ jsonSchemaExamples: ['4b5v4398573406'] }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mealplanner/:username/week/:start-date',
    describeRoute({
      deprecated: false,
      description:
        "Retrieve a meal planned week for the given user. The username must be a spoonacular user and the hash must the the user's hash that can be found in his/her account.",
      externalDocs: {
        description: 'Read entire docs',
        url: 'https://spoonacular.com/food-api/docs#Get-Meal-Plan-Week',
      },
      operationId: 'getMealPlanWeek',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: {
                    days: [
                      {
                        date: 1589155200,
                        day: 'Monday',
                        items: [
                          {
                            id: 1976489,
                            position: 1,
                            slot: 1,
                            type: 'RECIPE',
                            value: {
                              id: 1023004,
                              imageType: '',
                              servings: 2,
                              title: 'Foolproof Meatloaf',
                            },
                          },
                          {
                            id: 1976490,
                            position: 2,
                            slot: 2,
                            type: 'CUSTOM_FOOD',
                            value: {
                              id: 345,
                              image:
                                'https://spoonacular.com/cdn/ingredients_100x100/bratwurst.jpg',
                              imageType: 'jpg',
                              servings: 1,
                              title: "Denn's Lamb Bratwurst - 1/2 Pkg",
                            },
                          },
                        ],
                        nutritionSummary: {
                          nutrients: [
                            { amount: 310, name: 'Calories', percentDailyNeeds: 16, unit: 'cal' },
                            { amount: 25, name: 'Fat', percentDailyNeeds: 38, unit: 'g' },
                            { amount: 1, name: 'Carbohydrates', percentDailyNeeds: 0, unit: 'g' },
                            { amount: 20, name: 'Protein', percentDailyNeeds: 40, unit: 'g' },
                          ],
                        },
                        nutritionSummaryBreakfast: {
                          nutrients: [
                            { amount: 0, name: 'Calories', percentDailyNeeds: 0, unit: 'cal' },
                            { amount: 0, name: 'Fat', percentDailyNeeds: 0, unit: 'g' },
                            { amount: 0, name: 'Carbohydrates', percentDailyNeeds: 0, unit: 'g' },
                            { amount: 0, name: 'Protein', percentDailyNeeds: 0, unit: 'g' },
                          ],
                        },
                        nutritionSummaryDinner: {
                          nutrients: [
                            { amount: 0, name: 'Calories', percentDailyNeeds: 0, unit: 'cal' },
                            { amount: 0, name: 'Fat', percentDailyNeeds: 0, unit: 'g' },
                            { amount: 0, name: 'Carbohydrates', percentDailyNeeds: 0, unit: 'g' },
                            { amount: 0, name: 'Protein', percentDailyNeeds: 0, unit: 'g' },
                          ],
                        },
                        nutritionSummaryLunch: {
                          nutrients: [
                            { amount: 310, name: 'Calories', percentDailyNeeds: 16, unit: 'cal' },
                            { amount: 25, name: 'Fat', percentDailyNeeds: 38, unit: 'g' },
                            { amount: 1, name: 'Carbohydrates', percentDailyNeeds: 0, unit: 'g' },
                            { amount: 20, name: 'Protein', percentDailyNeeds: 40, unit: 'g' },
                          ],
                        },
                      },
                      {
                        date: 1589241600,
                        day: 'Tuesday',
                        items: [
                          {
                            id: 1976491,
                            position: 3,
                            slot: 1,
                            type: 'INGREDIENTS',
                            value: {
                              id: 877,
                              imageType: 'jpg',
                              ingredients: [
                                {
                                  amount: '1',
                                  image:
                                    'https://spoonacular.com/cdn/ingredients_100x100/apple.jpg',
                                  name: 'apple',
                                  unit: '',
                                },
                                {
                                  amount: '1',
                                  image:
                                    'https://spoonacular.com/cdn/ingredients_100x100/bananas.jpg',
                                  name: 'banana',
                                  unit: '',
                                },
                              ],
                              name: '',
                              servings: 1,
                              title: 'apple and banana',
                            },
                          },
                        ],
                        nutritionSummary: {
                          nutrients: [
                            { amount: 200, name: 'Calories', percentDailyNeeds: 10, unit: 'cal' },
                            { amount: 1, name: 'Fat', percentDailyNeeds: 1, unit: 'g' },
                            { amount: 52, name: 'Carbohydrates', percentDailyNeeds: 17, unit: 'g' },
                            { amount: 2, name: 'Protein', percentDailyNeeds: 4, unit: 'g' },
                          ],
                        },
                        nutritionSummaryBreakfast: {
                          nutrients: [
                            { amount: 200, name: 'Calories', percentDailyNeeds: 10, unit: 'cal' },
                            { amount: 1, name: 'Fat', percentDailyNeeds: 1, unit: 'g' },
                            { amount: 52, name: 'Carbohydrates', percentDailyNeeds: 17, unit: 'g' },
                            { amount: 2, name: 'Protein', percentDailyNeeds: 4, unit: 'g' },
                          ],
                        },
                        nutritionSummaryDinner: {
                          nutrients: [
                            { amount: 0, name: 'Calories', percentDailyNeeds: 0, unit: 'cal' },
                            { amount: 0, name: 'Fat', percentDailyNeeds: 0, unit: 'g' },
                            { amount: 0, name: 'Carbohydrates', percentDailyNeeds: 0, unit: 'g' },
                            { amount: 0, name: 'Protein', percentDailyNeeds: 0, unit: 'g' },
                          ],
                        },
                        nutritionSummaryLunch: {
                          nutrients: [
                            { amount: 0, name: 'Calories', percentDailyNeeds: 0, unit: 'cal' },
                            { amount: 0, name: 'Fat', percentDailyNeeds: 0, unit: 'g' },
                            { amount: 0, name: 'Carbohydrates', percentDailyNeeds: 0, unit: 'g' },
                            { amount: 0, name: 'Protein', percentDailyNeeds: 0, unit: 'g' },
                          ],
                        },
                      },
                      {
                        date: 1589328000,
                        day: 'Wednesday',
                        items: [
                          {
                            id: 1976492,
                            position: 4,
                            slot: 1,
                            type: 'MENU_ITEM',
                            value: {
                              id: 378557,
                              image:
                                'https://images.spoonacular.com/file/wximages/378557-312x231.png',
                              imageType: 'png',
                              servings: 1,
                              title: 'BBQ Steak Pizza, 9',
                            },
                          },
                        ],
                        nutritionSummary: {
                          nutrients: [
                            { amount: 180, name: 'Calories', percentDailyNeeds: 9, unit: 'cal' },
                            { amount: 6, name: 'Fat', percentDailyNeeds: 9, unit: 'g' },
                            { amount: 22, name: 'Carbohydrates', percentDailyNeeds: 7, unit: 'g' },
                            { amount: 10, name: 'Protein', percentDailyNeeds: 20, unit: 'g' },
                          ],
                        },
                        nutritionSummaryBreakfast: {
                          nutrients: [
                            { amount: 180, name: 'Calories', percentDailyNeeds: 9, unit: 'cal' },
                            { amount: 6, name: 'Fat', percentDailyNeeds: 9, unit: 'g' },
                            { amount: 22, name: 'Carbohydrates', percentDailyNeeds: 7, unit: 'g' },
                            { amount: 10, name: 'Protein', percentDailyNeeds: 20, unit: 'g' },
                          ],
                        },
                        nutritionSummaryDinner: {
                          nutrients: [
                            { amount: 0, name: 'Calories', percentDailyNeeds: 0, unit: 'cal' },
                            { amount: 0, name: 'Fat', percentDailyNeeds: 0, unit: 'g' },
                            { amount: 0, name: 'Carbohydrates', percentDailyNeeds: 0, unit: 'g' },
                            { amount: 0, name: 'Protein', percentDailyNeeds: 0, unit: 'g' },
                          ],
                        },
                        nutritionSummaryLunch: {
                          nutrients: [
                            { amount: 0, name: 'Calories', percentDailyNeeds: 0, unit: 'cal' },
                            { amount: 0, name: 'Fat', percentDailyNeeds: 0, unit: 'g' },
                            { amount: 0, name: 'Carbohydrates', percentDailyNeeds: 0, unit: 'g' },
                            { amount: 0, name: 'Protein', percentDailyNeeds: 0, unit: 'g' },
                          ],
                        },
                      },
                    ],
                  },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    days: Schema.Array(
                      Schema.Struct({
                        date: Schema.Number,
                        day: Schema.String.check(
                          Schema.makeFilter((input) => [...input].length >= 1, {
                            expected: 'a string of at least 1 character',
                          }),
                        ),
                        items: Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              id: Schema.Number.check(Schema.isInt()),
                              position: Schema.Number.check(Schema.isInt()),
                              slot: Schema.Number.check(Schema.isInt()),
                              type: Schema.String.check(
                                Schema.makeFilter((input) => [...input].length >= 1, {
                                  expected: 'a string of at least 1 character',
                                }),
                              ),
                              value: Schema.optionalKey(
                                Schema.Struct({
                                  id: Schema.Number,
                                  imageType: Schema.String,
                                  servings: Schema.Number,
                                  title: Schema.String.check(
                                    Schema.makeFilter((input) => [...input].length >= 1, {
                                      expected: 'a string of at least 1 character',
                                    }),
                                  ),
                                }),
                              ),
                            }),
                          ).check(Schema.isMinLength(0), Schema.isUnique()),
                        ),
                        nutritionSummary: Schema.optionalKey(
                          Schema.Struct({
                            nutrients: Schema.Array(
                              Schema.Struct({
                                amount: Schema.Number,
                                name: Schema.String.check(
                                  Schema.makeFilter((input) => [...input].length >= 1, {
                                    expected: 'a string of at least 1 character',
                                  }),
                                ),
                                percentDailyNeeds: Schema.Number,
                                unit: Schema.String.check(
                                  Schema.makeFilter((input) => [...input].length >= 1, {
                                    expected: 'a string of at least 1 character',
                                  }),
                                ),
                              }),
                            ).check(Schema.isMinLength(0), Schema.isUnique()),
                          }),
                        ),
                        nutritionSummaryBreakfast: Schema.optionalKey(
                          Schema.Struct({
                            nutrients: Schema.Array(
                              Schema.Struct({
                                amount: Schema.Number,
                                name: Schema.String.check(
                                  Schema.makeFilter((input) => [...input].length >= 1, {
                                    expected: 'a string of at least 1 character',
                                  }),
                                ),
                                percentDailyNeeds: Schema.Number,
                                unit: Schema.String.check(
                                  Schema.makeFilter((input) => [...input].length >= 1, {
                                    expected: 'a string of at least 1 character',
                                  }),
                                ),
                              }),
                            ).check(Schema.isMinLength(0), Schema.isUnique()),
                          }),
                        ),
                        nutritionSummaryDinner: Schema.optionalKey(
                          Schema.Struct({
                            nutrients: Schema.Array(
                              Schema.Struct({
                                amount: Schema.Number,
                                name: Schema.String.check(
                                  Schema.makeFilter((input) => [...input].length >= 1, {
                                    expected: 'a string of at least 1 character',
                                  }),
                                ),
                                percentDailyNeeds: Schema.Number,
                                unit: Schema.String.check(
                                  Schema.makeFilter((input) => [...input].length >= 1, {
                                    expected: 'a string of at least 1 character',
                                  }),
                                ),
                              }),
                            ).check(Schema.isMinLength(0), Schema.isUnique()),
                          }),
                        ),
                        nutritionSummaryLunch: Schema.optionalKey(
                          Schema.Struct({
                            nutrients: Schema.Array(
                              Schema.Struct({
                                amount: Schema.Number,
                                name: Schema.String.check(
                                  Schema.makeFilter((input) => [...input].length >= 1, {
                                    expected: 'a string of at least 1 character',
                                  }),
                                ),
                                percentDailyNeeds: Schema.Number,
                                unit: Schema.String.check(
                                  Schema.makeFilter((input) => [...input].length >= 1, {
                                    expected: 'a string of at least 1 character',
                                  }),
                                ),
                              }),
                            ).check(Schema.isMinLength(0), Schema.isUnique()),
                          }),
                        ),
                      }),
                    ).check(Schema.isMinLength(0), Schema.isUnique()),
                  }).annotate({ description: '' }),
                ),
              ),
            },
          },
          description: 'Success',
          headers: {},
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary: 'Get Meal Plan Week',
      tags: ['meal planning'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          username: Schema.String.annotate({ jsonSchemaExamples: ['dsky'] }),
          'start-date': Schema.String.annotate({ jsonSchemaExamples: ['2020-06-01'] }),
        }),
      ),
    ),
    validator('query', Schema.toStandardSchemaV1(Schema.Struct({ hash: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
