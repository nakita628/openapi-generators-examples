import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

export const recipesHandler = new Hono()
  .post(
    '/recipes/analyze',
    describeRoute({
      deprecated: false,
      description:
        'This endpoint allows you to send raw recipe information, such as title, servings, and ingredients, to then see what we compute (badges, diets, nutrition, and more). This is useful if you have your own recipe data and want to enrich it with our semantic analysis.',
      externalDocs: {
        description: 'Read entire docs',
        url: 'https://spoonacular.com/food-api/docs#Analyze-Recipe',
      },
      operationId: 'analyzeRecipe',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.object({})) } },
          description: 'Success',
          headers: {},
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary: 'Analyze Recipe',
    }),
    validator(
      'query',
      v.partial(
        v.object({
          language: v.pipe(v.string(), v.metadata({ examples: ['en'] })),
          includeNutrition: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: [false] }),
          ),
          includeTaste: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: [false] }),
          ),
        }),
      ),
    ),
    validator(
      'json',
      v.partial(
        v.object({
          ingredients: v.array(v.string()),
          instructions: v.string(),
          servings: v.pipe(v.number(), v.integer()),
          title: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/recipes/analyzeInstructions',
    describeRoute({
      deprecated: false,
      description:
        "This endpoint allows you to break down instructions into atomic steps. Furthermore, each step will contain the ingredients and equipment required. Additionally, all ingredients and equipment from the recipe's instructions will be extracted independently of the step they're used in.",
      externalDocs: {
        description: 'Read entire docs',
        url: 'https://spoonacular.com/food-api/docs#Analyze-Recipe-Instructions',
      },
      operationId: 'analyzeRecipeInstructions',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: {
                    equipment: [{ id: 404645, name: 'frying pan' }],
                    ingredients: [
                      { id: 2027, name: 'oregano' },
                      { id: 11215, name: 'garlic' },
                      { id: 11282, name: 'onion' },
                      { id: 2047, name: 'salt' },
                    ],
                    parsedInstructions: [
                      {
                        name: '',
                        steps: [
                          {
                            equipment: [
                              {
                                id: 404645,
                                image: 'pan.png',
                                localizedName: 'frying pan',
                                name: 'frying pan',
                              },
                            ],
                            ingredients: [
                              {
                                id: 11215,
                                image: 'garlic.png',
                                localizedName: 'garlic',
                                name: 'garlic',
                              },
                              {
                                id: 11282,
                                image: 'brown-onion.png',
                                localizedName: 'onion',
                                name: 'onion',
                              },
                            ],
                            number: 1,
                            step: 'Put the garlic in a pan and then add the onion.',
                          },
                          {
                            equipment: [],
                            ingredients: [
                              {
                                id: 2027,
                                image: 'oregano.jpg',
                                localizedName: 'oregano',
                                name: 'oregano',
                              },
                              { id: 2047, image: 'salt.jpg', localizedName: 'salt', name: 'salt' },
                            ],
                            number: 2,
                            step: 'Add some salt and oregano.',
                          },
                        ],
                      },
                    ],
                  },
                },
              },
              schema: resolver(
                v.pipe(
                  v.object({
                    equipment: v.pipe(
                      v.array(
                        v.object({ id: v.number(), name: v.pipe(v.string(), v.minCodePoints(1)) }),
                      ),
                      v.minLength(0),
                      v.check((input) => new Set(input).size === input.length),
                    ),
                    ingredients: v.pipe(
                      v.array(
                        v.object({ id: v.number(), name: v.pipe(v.string(), v.minCodePoints(1)) }),
                      ),
                      v.minLength(0),
                      v.check((input) => new Set(input).size === input.length),
                    ),
                    parsedInstructions: v.pipe(
                      v.array(
                        v.object({
                          name: v.string(),
                          steps: v.optional(
                            v.pipe(
                              v.array(
                                v.object({
                                  equipment: v.optional(
                                    v.pipe(
                                      v.array(
                                        v.object({
                                          id: v.number(),
                                          image: v.pipe(v.string(), v.minCodePoints(1)),
                                          localizedName: v.pipe(v.string(), v.minCodePoints(1)),
                                          name: v.pipe(v.string(), v.minCodePoints(1)),
                                        }),
                                      ),
                                      v.minLength(0),
                                      v.check((input) => new Set(input).size === input.length),
                                    ),
                                  ),
                                  ingredients: v.optional(
                                    v.pipe(
                                      v.array(
                                        v.object({
                                          id: v.number(),
                                          image: v.pipe(v.string(), v.minCodePoints(1)),
                                          localizedName: v.pipe(v.string(), v.minCodePoints(1)),
                                          name: v.pipe(v.string(), v.minCodePoints(1)),
                                        }),
                                      ),
                                      v.minLength(0),
                                      v.check((input) => new Set(input).size === input.length),
                                    ),
                                  ),
                                  number: v.number(),
                                  step: v.pipe(v.string(), v.minCodePoints(1)),
                                }),
                              ),
                              v.minLength(0),
                              v.check((input) => new Set(input).size === input.length),
                            ),
                          ),
                        }),
                      ),
                      v.minLength(0),
                      v.check((input) => new Set(input).size === input.length),
                    ),
                  }),
                  v.description(''),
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
      summary: 'Analyze Recipe Instructions',
      tags: ['recipes'],
    }),
    validator(
      'header',
      v.partial(
        v.object({
          'content-type': v.pipe(
            v.picklist([
              'application/x-www-form-urlencoded',
              'application/json',
              'multipart/form-data',
            ]),
            v.metadata({ examples: ['application/json'] }),
          ),
        }),
      ),
    ),
    validator('form', v.string()),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/recipes/autocomplete',
    describeRoute({
      deprecated: false,
      description: 'Autocomplete a partial input to suggest possible recipe names.',
      externalDocs: {
        description: 'Read entire docs',
        url: 'https://spoonacular.com/food-api/docs#Autocomplete-Recipe-Search',
      },
      operationId: 'autocompleteRecipeSearch',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: [
                    { id: 296687, imageType: 'jpg', title: 'chicken' },
                    { id: 42569, imageType: 'jpg', title: 'chicken bbq' },
                    { id: 83890, imageType: 'jpg', title: 'chicken blt' },
                    { id: 737543, imageType: 'jpg', title: 'chicken pie' },
                  ],
                },
              },
              schema: resolver(
                v.pipe(
                  v.pipe(
                    v.array(
                      v.object({
                        id: v.pipe(v.number(), v.integer()),
                        imageType: v.pipe(v.string(), v.minCodePoints(1)),
                        title: v.pipe(v.string(), v.minCodePoints(1)),
                      }),
                    ),
                    v.minLength(0),
                    v.check((input) => new Set(input).size === input.length),
                  ),
                  v.description(''),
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
      summary: 'Autocomplete Recipe Search',
      tags: ['recipes'],
    }),
    validator(
      'query',
      v.object({
        query: v.optional(v.pipe(v.string(), v.metadata({ examples: ['burger'] }))),
        number: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '10',
          ),
          v.metadata({ examples: [10], default: 10 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/recipes/complexSearch',
    describeRoute({
      deprecated: false,
      description:
        'Search through hundreds of thousands of recipes using advanced filtering and ranking. NOTE: This method combines searching by query, by ingredients, and by nutrients into one endpoint.',
      externalDocs: {
        description: 'Read entire docs',
        url: 'https://spoonacular.com/food-api/docs#Search-Recipes',
      },
      operationId: 'searchRecipes',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: {
                    number: 2,
                    offset: 0,
                    results: [
                      {
                        calories: 584,
                        carbs: '84g',
                        fat: '20g',
                        id: 716429,
                        image: 'https://spoonacular.com/recipeImages/716429-312x231.jpg',
                        imageType: 'jpg',
                        protein: '19g',
                        title: 'Pasta with Garlic, Scallions, Cauliflower & Breadcrumbs',
                      },
                      {
                        calories: 521,
                        carbs: '69g',
                        fat: '10g',
                        id: 715538,
                        image: 'https://spoonacular.com/recipeImages/715538-312x231.jpg',
                        imageType: 'jpg',
                        protein: '35g',
                        title: 'What to make for dinner tonight?? Bruschetta Style Pork & Pasta',
                      },
                    ],
                    totalResults: 86,
                  },
                },
              },
              schema: resolver(
                v.pipe(
                  v.object({
                    number: v.pipe(v.number(), v.integer()),
                    offset: v.pipe(v.number(), v.integer()),
                    results: v.pipe(
                      v.array(
                        v.object({
                          calories: v.number(),
                          carbs: v.pipe(v.string(), v.minCodePoints(1)),
                          fat: v.pipe(v.string(), v.minCodePoints(1)),
                          id: v.pipe(v.number(), v.integer()),
                          image: v.pipe(v.string(), v.minCodePoints(1)),
                          imageType: v.pipe(v.string(), v.minCodePoints(1)),
                          protein: v.pipe(v.string(), v.minCodePoints(1)),
                          title: v.pipe(v.string(), v.minCodePoints(1)),
                        }),
                      ),
                      v.minLength(0),
                      v.check((input) => new Set(input).size === input.length),
                    ),
                    totalResults: v.pipe(v.number(), v.integer()),
                  }),
                  v.description(''),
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
      summary: 'Search Recipes',
      tags: ['recipes'],
    }),
    validator(
      'query',
      v.object({
        query: v.optional(v.pipe(v.string(), v.metadata({ examples: ['burger'] }))),
        cuisine: v.optional(v.pipe(v.string(), v.metadata({ examples: ['italian'] }))),
        excludeCuisine: v.optional(v.pipe(v.string(), v.metadata({ examples: ['greek'] }))),
        diet: v.optional(v.pipe(v.string(), v.metadata({ examples: ['vegetarian'] }))),
        intolerances: v.optional(v.pipe(v.string(), v.metadata({ examples: ['gluten'] }))),
        equipment: v.optional(v.pipe(v.string(), v.metadata({ examples: ['pan'] }))),
        includeIngredients: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['tomato,cheese'] })),
        ),
        excludeIngredients: v.optional(v.pipe(v.string(), v.metadata({ examples: ['eggs'] }))),
        type: v.optional(v.pipe(v.string(), v.metadata({ examples: ['main course'] }))),
        instructionsRequired: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: [true] }),
          ),
        ),
        fillIngredients: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: [false] }),
          ),
        ),
        addRecipeInformation: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: [false] }),
          ),
        ),
        addRecipeNutrition: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: [false] }),
          ),
        ),
        author: v.optional(v.pipe(v.string(), v.metadata({ examples: ['coffeebean'] }))),
        tags: v.optional(v.string()),
        recipeBoxId: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [2468] }),
          ),
        ),
        titleMatch: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Crock Pot'] }))),
        maxReadyTime: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [20] }),
          ),
        ),
        ignorePantry: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({ examples: [false] }),
        ),
        sort: v.optional(v.pipe(v.string(), v.metadata({ examples: ['calories'] }))),
        sortDirection: v.optional(v.pipe(v.string(), v.metadata({ examples: ['asc'] }))),
        minCarbs: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [10] }),
          ),
        ),
        maxCarbs: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [100] }),
          ),
        ),
        minProtein: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [10] }),
          ),
        ),
        maxProtein: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [100] }),
          ),
        ),
        minCalories: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [50] }),
          ),
        ),
        maxCalories: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [800] }),
          ),
        ),
        minFat: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        maxFat: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [100] }),
          ),
        ),
        minAlcohol: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [0] }),
          ),
        ),
        maxAlcohol: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [100] }),
          ),
        ),
        minCaffeine: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [0] }),
          ),
        ),
        maxCaffeine: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [100] }),
          ),
        ),
        minCopper: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [0] }),
          ),
        ),
        maxCopper: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [100] }),
          ),
        ),
        minCalcium: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [0] }),
          ),
        ),
        maxCalcium: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [100] }),
          ),
        ),
        minCholine: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [0] }),
          ),
        ),
        maxCholine: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [100] }),
          ),
        ),
        minCholesterol: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [0] }),
          ),
        ),
        maxCholesterol: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [100] }),
          ),
        ),
        minFluoride: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [0] }),
          ),
        ),
        maxFluoride: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [100] }),
          ),
        ),
        minSaturatedFat: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [0] }),
          ),
        ),
        maxSaturatedFat: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [100] }),
          ),
        ),
        minVitaminA: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [0] }),
          ),
        ),
        maxVitaminA: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [100] }),
          ),
        ),
        minVitaminC: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [0] }),
          ),
        ),
        maxVitaminC: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [100] }),
          ),
        ),
        minVitaminD: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [0] }),
          ),
        ),
        maxVitaminD: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [100] }),
          ),
        ),
        minVitaminE: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [0] }),
          ),
        ),
        maxVitaminE: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [100] }),
          ),
        ),
        minVitaminK: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [0] }),
          ),
        ),
        maxVitaminK: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [100] }),
          ),
        ),
        minVitaminB1: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [0] }),
          ),
        ),
        maxVitaminB1: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [100] }),
          ),
        ),
        minVitaminB2: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [0] }),
          ),
        ),
        maxVitaminB2: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [100] }),
          ),
        ),
        minVitaminB5: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [0] }),
          ),
        ),
        maxVitaminB5: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [100] }),
          ),
        ),
        minVitaminB3: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [0] }),
          ),
        ),
        maxVitaminB3: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [100] }),
          ),
        ),
        minVitaminB6: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [0] }),
          ),
        ),
        maxVitaminB6: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [100] }),
          ),
        ),
        minVitaminB12: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [0] }),
          ),
        ),
        maxVitaminB12: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [100] }),
          ),
        ),
        minFiber: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [0] }),
          ),
        ),
        maxFiber: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [100] }),
          ),
        ),
        minFolate: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [0] }),
          ),
        ),
        maxFolate: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [100] }),
          ),
        ),
        minFolicAcid: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [0] }),
          ),
        ),
        maxFolicAcid: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [100] }),
          ),
        ),
        minIodine: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [0] }),
          ),
        ),
        maxIodine: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [100] }),
          ),
        ),
        minIron: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [0] }),
          ),
        ),
        maxIron: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [100] }),
          ),
        ),
        minMagnesium: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [0] }),
          ),
        ),
        maxMagnesium: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [100] }),
          ),
        ),
        minManganese: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [0] }),
          ),
        ),
        maxManganese: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [100] }),
          ),
        ),
        minPhosphorus: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [0] }),
          ),
        ),
        maxPhosphorus: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [100] }),
          ),
        ),
        minPotassium: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [0] }),
          ),
        ),
        maxPotassium: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [100] }),
          ),
        ),
        minSelenium: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [0] }),
          ),
        ),
        maxSelenium: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [100] }),
          ),
        ),
        minSodium: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [0] }),
          ),
        ),
        maxSodium: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [100] }),
          ),
        ),
        minSugar: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [0] }),
          ),
        ),
        maxSugar: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [100] }),
          ),
        ),
        minZinc: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [0] }),
          ),
        ),
        maxZinc: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [100] }),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0, maximum: 900 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
            v.maxValue(900),
          ),
        ),
        number: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '10',
          ),
          v.metadata({ examples: [10], default: 10 }),
        ),
        limitLicense: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
          v.metadata({ examples: [true] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/recipes/convert',
    describeRoute({
      deprecated: false,
      description: 'Convert amounts like "2 cups of flour to grams".',
      externalDocs: {
        description: 'Read entire docs',
        url: 'https://spoonacular.com/food-api/docs#Convert-Amounts',
      },
      operationId: 'convertAmounts',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: {
                    answer: '2.5 cups flour translates to 312.5 grams.',
                    sourceAmount: 2.5,
                    sourceUnit: 'cups',
                    targetAmount: 312.5,
                    targetUnit: 'grams',
                  },
                },
              },
              schema: resolver(
                v.pipe(
                  v.object({
                    answer: v.pipe(v.string(), v.minCodePoints(1)),
                    sourceAmount: v.number(),
                    sourceUnit: v.pipe(v.string(), v.minCodePoints(1)),
                    targetAmount: v.number(),
                    targetUnit: v.pipe(v.string(), v.minCodePoints(1)),
                  }),
                  v.description(''),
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
      summary: 'Convert Amounts',
      tags: ['recipes'],
    }),
    validator(
      'query',
      v.object({
        ingredientName: v.pipe(v.string(), v.metadata({ examples: ['flour'] })),
        sourceAmount: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [2.5] }),
        ),
        sourceUnit: v.pipe(v.string(), v.metadata({ examples: ['cups'] })),
        targetUnit: v.pipe(v.string(), v.metadata({ examples: ['grams'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/recipes/cuisine',
    describeRoute({
      deprecated: false,
      description: "Classify the recipe's cuisine.",
      externalDocs: {
        description: 'Read entire docs',
        url: 'https://spoonacular.com/food-api/docs#Classify-Cuisine',
      },
      operationId: 'classifyCuisine',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: {
                    confidence: 0,
                    cuisine: 'Mediterranean',
                    cuisines: ['Mediterranean', 'European', 'Italian'],
                  },
                },
              },
              schema: resolver(
                v.pipe(
                  v.object({
                    confidence: v.number(),
                    cuisine: v.pipe(v.string(), v.minCodePoints(1)),
                    cuisines: v.array(v.string()),
                  }),
                  v.description(''),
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
      summary: 'Classify Cuisine',
      tags: ['recipes'],
    }),
    validator(
      'header',
      v.partial(
        v.object({
          'content-type': v.pipe(
            v.picklist([
              'application/x-www-form-urlencoded',
              'application/json',
              'multipart/form-data',
            ]),
            v.metadata({ examples: ['application/json'] }),
          ),
        }),
      ),
    ),
    validator('form', v.string()),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/recipes/extract',
    describeRoute({
      deprecated: false,
      description:
        'This endpoint lets you extract recipe data such as title, ingredients, and instructions from any properly formatted Website.',
      externalDocs: {
        description: 'Read entire docs',
        url: 'https://spoonacular.com/food-api/docs#Extract-Recipe-from-Website',
      },
      operationId: 'extractRecipeFromWebsite',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: {
                    aggregateLikes: 209,
                    analyzedInstructions: [],
                    cheap: false,
                    creditsText: 'Full Belly Sisters',
                    cuisines: [],
                    dairyFree: false,
                    diets: [],
                    dishTypes: ['lunch', 'main course', 'main dish', 'dinner'],
                    extendedIngredients: [
                      {
                        aisle: 'Milk, Eggs, Other Dairy',
                        amount: 1,
                        consitency: 'solid',
                        id: 1001,
                        image: 'butter-sliced.jpg',
                        measures: {
                          metric: { amount: 1, unitLong: 'Tbsp', unitShort: 'Tbsp' },
                          us: { amount: 1, unitLong: 'Tbsp', unitShort: 'Tbsp' },
                        },
                        meta: [],
                        name: 'butter',
                        original: '1 tbsp butter',
                        originalName: 'butter',
                        unit: 'tbsp',
                      },
                      {
                        aisle: 'Produce',
                        amount: 2,
                        consitency: 'solid',
                        id: 10011135,
                        image: 'cauliflower.jpg',
                        measures: {
                          metric: { amount: 473.176, unitLong: 'milliliters', unitShort: 'ml' },
                          us: { amount: 2, unitLong: 'cups', unitShort: 'cups' },
                        },
                        meta: ['frozen', 'thawed', 'cut into bite-sized pieces'],
                        name: 'cauliflower florets',
                        original:
                          'about 2 cups frozen cauliflower florets, thawed, cut into bite-sized pieces',
                        originalName:
                          'about frozen cauliflower florets, thawed, cut into bite-sized pieces',
                        unit: 'cups',
                      },
                      {
                        aisle: 'Cheese',
                        amount: 2,
                        consitency: 'solid',
                        id: 1041009,
                        image: 'cheddar-cheese.png',
                        measures: {
                          metric: { amount: 2, unitLong: 'Tbsps', unitShort: 'Tbsps' },
                          us: { amount: 2, unitLong: 'Tbsps', unitShort: 'Tbsps' },
                        },
                        meta: ['grated', '(I used romano)'],
                        name: 'cheese',
                        original: '2 tbsp grated cheese (I used romano)',
                        originalName: 'grated cheese (I used romano)',
                        unit: 'tbsp',
                      },
                      {
                        aisle: 'Oil, Vinegar, Salad Dressing',
                        amount: 1,
                        consitency: 'liquid',
                        id: 1034053,
                        image: 'olive-oil.jpg',
                        measures: {
                          metric: { amount: 1, unitLong: 'Tbsp', unitShort: 'Tbsp' },
                          us: { amount: 1, unitLong: 'Tbsp', unitShort: 'Tbsp' },
                        },
                        meta: [],
                        name: 'extra virgin olive oil',
                        original: '1-2 tbsp extra virgin olive oil',
                        originalName: 'extra virgin olive oil',
                        unit: 'tbsp',
                      },
                      {
                        aisle: 'Produce',
                        amount: 5,
                        consitency: 'solid',
                        id: 11215,
                        image: 'garlic.jpg',
                        measures: {
                          metric: { amount: 5, unitLong: 'cloves', unitShort: 'cloves' },
                          us: { amount: 5, unitLong: 'cloves', unitShort: 'cloves' },
                        },
                        meta: [],
                        name: 'garlic',
                        original: '5-6 cloves garlic',
                        originalName: 'garlic',
                        unit: 'cloves',
                      },
                      {
                        aisle: 'Pasta and Rice',
                        amount: 6,
                        consitency: 'solid',
                        id: 20420,
                        image: 'fusilli.jpg',
                        measures: {
                          metric: { amount: 170.097, unitLong: 'grams', unitShort: 'g' },
                          us: { amount: 6, unitLong: 'ounces', unitShort: 'oz' },
                        },
                        meta: ['(I used linguine)'],
                        name: 'pasta',
                        original: '6-8 ounces pasta (I used linguine)',
                        originalName: 'pasta (I used linguine)',
                        unit: 'ounces',
                      },
                      {
                        aisle: 'Spices and Seasonings',
                        amount: 2,
                        consitency: 'solid',
                        id: 1032009,
                        image: 'red-pepper-flakes.jpg',
                        measures: {
                          metric: { amount: 2, unitLong: 'pinches', unitShort: 'pinches' },
                          us: { amount: 2, unitLong: 'pinches', unitShort: 'pinches' },
                        },
                        meta: ['red'],
                        name: 'red pepper flakes',
                        original: 'couple of pinches red pepper flakes, optional',
                        originalName: 'couple of red pepper flakes, optional',
                        unit: 'pinches',
                      },
                      {
                        aisle: 'Spices and Seasonings',
                        amount: 2,
                        consitency: 'solid',
                        id: 1102047,
                        image: 'salt-and-pepper.jpg',
                        measures: {
                          metric: { amount: 2, unitLong: 'servings', unitShort: 'servings' },
                          us: { amount: 2, unitLong: 'servings', unitShort: 'servings' },
                        },
                        meta: ['to taste'],
                        name: 'salt and pepper',
                        original: 'salt and pepper, to taste',
                        originalName: 'salt and pepper, to taste',
                        unit: 'servings',
                      },
                      {
                        aisle: 'Produce',
                        amount: 3,
                        consitency: 'solid',
                        id: 11291,
                        image: 'spring-onions.jpg',
                        measures: {
                          metric: { amount: 3, unitLong: '', unitShort: '' },
                          us: { amount: 3, unitLong: '', unitShort: '' },
                        },
                        meta: ['white', 'green', 'separated', 'chopped'],
                        name: 'scallions',
                        original: '3 scallions, chopped, white and green parts separated',
                        originalName: 'scallions, chopped, white and green parts separated',
                        unit: '',
                      },
                      {
                        aisle: 'Alcoholic Beverages',
                        amount: 2,
                        consitency: 'liquid',
                        id: 14106,
                        image: 'white-wine.jpg',
                        measures: {
                          metric: { amount: 2, unitLong: 'Tbsps', unitShort: 'Tbsps' },
                          us: { amount: 2, unitLong: 'Tbsps', unitShort: 'Tbsps' },
                        },
                        meta: ['white'],
                        name: 'white wine',
                        original: '2-3 tbsp white wine',
                        originalName: 'white wine',
                        unit: 'tbsp',
                      },
                      {
                        aisle: 'Pasta and Rice',
                        amount: 0.25,
                        consitency: 'solid',
                        id: 99025,
                        image: 'breadcrumbs.jpg',
                        measures: {
                          metric: { amount: 59.147, unitLong: 'milliliters', unitShort: 'ml' },
                          us: { amount: 0.25, unitLong: 'cups', unitShort: 'cups' },
                        },
                        meta: ['whole wheat', '(I used panko)'],
                        name: 'whole wheat bread crumbs',
                        original: '1/4 cup whole wheat bread crumbs (I used panko)',
                        originalName: 'whole wheat bread crumbs (I used panko)',
                        unit: 'cup',
                      },
                    ],
                    gaps: 'no',
                    glutenFree: false,
                    healthScore: 19,
                    id: 716429,
                    image: 'https://spoonacular.com/recipeImages/716429-556x370.jpg',
                    imageType: 'jpg',
                    instructions: '',
                    ketogenic: false,
                    license: 'CC BY-SA 3.0',
                    lowFodmap: false,
                    occasions: [],
                    pricePerServing: 163.15,
                    readyInMinutes: 45,
                    servings: 2,
                    sourceName: 'Full Belly Sisters',
                    sourceUrl:
                      'http://fullbellysisters.blogspot.com/2012/06/pasta-with-garlic-scallions-cauliflower.html',
                    spoonacularScore: 83,
                    spoonacularSourceUrl:
                      'https://spoonacular.com/pasta-with-garlic-scallions-cauliflower-breadcrumbs-716429',
                    summary:
                      'Pasta with Garlic, Scallions, Cauliflower & Breadcrumbs might be a good recipe to expand your main course repertoire. One portion of this dish contains approximately <b>19g of protein </b>,  <b>20g of fat </b>, and a total of  <b>584 calories </b>. For  <b>$1.63 per serving </b>, this recipe  <b>covers 23% </b> of your daily requirements of vitamins and minerals. This recipe serves 2. It is brought to you by fullbellysisters.blogspot.com. 209 people were glad they tried this recipe. A mixture of scallions, salt and pepper, white wine, and a handful of other ingredients are all it takes to make this recipe so scrumptious. From preparation to the plate, this recipe takes approximately  <b>45 minutes </b>. All things considered, we decided this recipe  <b>deserves a spoonacular score of 83% </b>. This score is awesome. If you like this recipe, take a look at these similar recipes: <a href="https://spoonacular.com/recipes/cauliflower-gratin-with-garlic-breadcrumbs-318375">Cauliflower Gratin with Garlic Breadcrumbs</a>, < href="https://spoonacular.com/recipes/pasta-with-cauliflower-sausage-breadcrumbs-30437">Pasta With Cauliflower, Sausage, & Breadcrumbs</a>, and <a href="https://spoonacular.com/recipes/pasta-with-roasted-cauliflower-parsley-and-breadcrumbs-30738">Pasta With Roasted Cauliflower, Parsley, And Breadcrumbs</a>.',
                    sustainable: false,
                    title: 'Pasta with Garlic, Scallions, Cauliflower & Breadcrumbs',
                    vegan: false,
                    vegetarian: false,
                    veryHealthy: false,
                    veryPopular: false,
                    weightWatcherSmartPoints: 17,
                    whole30: false,
                    winePairing: {
                      pairedWines: ['chardonnay', 'gruener veltliner', 'sauvignon blanc'],
                      pairingText:
                        'Chardonnay, Gruener Veltliner, and Sauvignon Blanc are great choices for Pasta. Sauvignon Blanc and Gruner Veltliner both have herby notes that complement salads with enough acid to match tart vinaigrettes, while a Chardonnay can be a good pick for creamy salad dressings. The Buddha Kat Winery Chardonnay with a 4 out of 5 star rating seems like a good match. It costs about 25 dollars per bottle.',
                      productMatches: [
                        {
                          averageRating: 0.8,
                          description:
                            'We barrel ferment our Chardonnay and age it in a mix of Oak and Stainless. Giving this light bodied wine modest oak character, a delicate floral aroma, and a warming finish.',
                          id: 469199,
                          imageUrl: 'https://spoonacular.com/productImages/469199-312x231.jpg',
                          link: 'https://www.amazon.com/2015-Buddha-Kat-Winery-Chardonnay/dp/B00OSAVVM4?tag=spoonacular-20',
                          price: '$25.0',
                          ratingCount: 1,
                          score: 0.55,
                          title: 'Buddha Kat Winery Chardonnay',
                        },
                      ],
                    },
                  },
                },
              },
              schema: resolver(
                v.pipe(
                  v.object({
                    aggregateLikes: v.pipe(v.number(), v.integer()),
                    analyzedInstructions: v.array(v.object({})),
                    cheap: v.boolean(),
                    creditsText: v.pipe(v.string(), v.minCodePoints(1)),
                    cuisines: v.array(v.string()),
                    dairyFree: v.boolean(),
                    diets: v.array(v.string()),
                    dishTypes: v.array(v.string()),
                    extendedIngredients: v.pipe(
                      v.array(
                        v.object({
                          aisle: v.pipe(v.string(), v.minCodePoints(1)),
                          amount: v.number(),
                          consitency: v.pipe(v.string(), v.minCodePoints(1)),
                          id: v.pipe(v.number(), v.integer()),
                          image: v.pipe(v.string(), v.minCodePoints(1)),
                          measures: v.optional(
                            v.object({
                              metric: v.object({
                                amount: v.number(),
                                unitLong: v.pipe(v.string(), v.minCodePoints(0)),
                                unitShort: v.pipe(v.string(), v.minCodePoints(0)),
                              }),
                              us: v.object({
                                amount: v.number(),
                                unitLong: v.pipe(v.string(), v.minCodePoints(0)),
                                unitShort: v.pipe(v.string(), v.minCodePoints(0)),
                              }),
                            }),
                          ),
                          meta: v.optional(v.array(v.string())),
                          name: v.pipe(v.string(), v.minCodePoints(1)),
                          original: v.pipe(v.string(), v.minCodePoints(1)),
                          originalName: v.pipe(v.string(), v.minCodePoints(1)),
                          unit: v.pipe(v.string(), v.minCodePoints(0)),
                        }),
                      ),
                      v.minLength(0),
                      v.check((input) => new Set(input).size === input.length),
                    ),
                    gaps: v.pipe(v.string(), v.minCodePoints(1)),
                    glutenFree: v.boolean(),
                    healthScore: v.number(),
                    id: v.pipe(v.number(), v.integer()),
                    image: v.pipe(v.string(), v.minCodePoints(1)),
                    imageType: v.pipe(v.string(), v.minCodePoints(1)),
                    instructions: v.string(),
                    ketogenic: v.boolean(),
                    license: v.pipe(v.string(), v.minCodePoints(1)),
                    lowFodmap: v.boolean(),
                    occasions: v.array(v.string()),
                    pricePerServing: v.number(),
                    readyInMinutes: v.pipe(v.number(), v.integer()),
                    servings: v.number(),
                    sourceName: v.pipe(v.string(), v.minCodePoints(1)),
                    sourceUrl: v.pipe(v.string(), v.minCodePoints(1)),
                    spoonacularScore: v.number(),
                    spoonacularSourceUrl: v.pipe(v.string(), v.minCodePoints(1)),
                    summary: v.pipe(v.string(), v.minCodePoints(1)),
                    sustainable: v.boolean(),
                    title: v.pipe(v.string(), v.minCodePoints(1)),
                    vegan: v.boolean(),
                    vegetarian: v.boolean(),
                    veryHealthy: v.boolean(),
                    veryPopular: v.boolean(),
                    weightWatcherSmartPoints: v.number(),
                    whole30: v.boolean(),
                    winePairing: v.object({
                      pairedWines: v.array(v.string()),
                      pairingText: v.pipe(v.string(), v.minCodePoints(1)),
                      productMatches: v.pipe(
                        v.array(
                          v.object({
                            averageRating: v.number(),
                            description: v.pipe(v.string(), v.minCodePoints(1)),
                            id: v.pipe(v.number(), v.integer()),
                            imageUrl: v.pipe(v.string(), v.minCodePoints(1)),
                            link: v.pipe(v.string(), v.minCodePoints(1)),
                            price: v.pipe(v.string(), v.minCodePoints(1)),
                            ratingCount: v.pipe(v.number(), v.integer()),
                            score: v.number(),
                            title: v.pipe(v.string(), v.minCodePoints(1)),
                          }),
                        ),
                        v.minLength(0),
                        v.check((input) => new Set(input).size === input.length),
                      ),
                    }),
                  }),
                  v.description(''),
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
      summary: 'Extract Recipe from Website',
      tags: ['recipes'],
    }),
    validator(
      'query',
      v.object({
        url: v.pipe(
          v.string(),
          v.metadata({
            examples: ['https://foodista.com/recipe/ZHK4KPB6/chocolate-crinkle-cookies'],
          }),
        ),
        forceExtraction: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: [true] }),
          ),
        ),
        analyze: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: [false] }),
          ),
        ),
        includeNutrition: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        includeTaste: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({ examples: [false] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/recipes/findByIngredients',
    describeRoute({
      deprecated: false,
      description:
        "\nEver wondered what recipes you can cook with the ingredients you have in your fridge or pantry? This endpoint lets you find recipes that either maximize the usage of ingredients you have at hand (pre shopping) or minimize the ingredients that you don't currently have (post shopping).\n        ",
      externalDocs: {
        description: 'Read entire docs',
        url: 'https://spoonacular.com/food-api/docs#Search-Recipes-by-Ingredients',
      },
      operationId: 'searchRecipesByIngredients',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: [
                    {
                      id: 73420,
                      image: 'https://spoonacular.com/recipeImages/73420-312x231.jpg',
                      imageType: 'jpg',
                      likes: 0,
                      missedIngredientCount: 3,
                      missedIngredients: [
                        {
                          aisle: 'Baking',
                          amount: 1,
                          id: 18371,
                          image: 'https://spoonacular.com/cdn/ingredients_100x100/white-powder.jpg',
                          meta: [],
                          name: 'baking powder',
                          original: '1 tsp baking powder',
                          originalName: 'baking powder',
                          unit: 'tsp',
                          unitLong: 'teaspoon',
                          unitShort: 'tsp',
                        },
                        {
                          aisle: 'Spices and Seasonings',
                          amount: 1,
                          id: 2010,
                          image: 'https://spoonacular.com/cdn/ingredients_100x100/cinnamon.jpg',
                          meta: [],
                          name: 'cinnamon',
                          original: '1 tsp cinnamon',
                          originalName: 'cinnamon',
                          unit: 'tsp',
                          unitLong: 'teaspoon',
                          unitShort: 'tsp',
                        },
                        {
                          aisle: 'Milk, Eggs, Other Dairy',
                          amount: 1,
                          id: 1123,
                          image: 'https://spoonacular.com/cdn/ingredients_100x100/egg.png',
                          meta: [],
                          name: 'egg',
                          original: '1 egg',
                          originalName: 'egg',
                          unit: '',
                          unitLong: '',
                          unitShort: '',
                        },
                      ],
                      title: 'Apple Or Peach Strudel',
                      unusedIngredients: [],
                      usedIngredientCount: 1,
                      usedIngredients: [
                        {
                          aisle: 'Produce',
                          amount: 6,
                          id: 9003,
                          image: 'https://spoonacular.com/cdn/ingredients_100x100/apple.jpg',
                          meta: [],
                          name: 'apples',
                          original: '6 large baking apples',
                          originalName: 'baking apples',
                          unit: 'large',
                          unitLong: 'larges',
                          unitShort: 'large',
                        },
                      ],
                    },
                    {
                      id: 632660,
                      image: 'https://spoonacular.com/recipeImages/632660-312x231.jpg',
                      imageType: 'jpg',
                      likes: 3,
                      missedIngredientCount: 4,
                      missedIngredients: [
                        {
                          aisle: 'Milk, Eggs, Other Dairy',
                          amount: 1.5,
                          extendedName: 'unsalted butter',
                          id: 1001,
                          image:
                            'https://spoonacular.com/cdn/ingredients_100x100/butter-sliced.jpg',
                          meta: ['unsalted', 'cold'],
                          name: 'butter',
                          original: '1 1/2 sticks cold unsalted butter cold unsalted butter<',
                          originalName: 'cold unsalted butter cold unsalted butter<',
                          unit: 'sticks',
                          unitLong: 'sticks',
                          unitShort: 'sticks',
                        },
                        {
                          aisle: 'Produce',
                          amount: 4,
                          id: 1079003,
                          image:
                            'https://spoonacular.com/cdn/ingredients_100x100/red-delicious-apples.png',
                          meta: [
                            'red',
                            ' such as golden delicious, peeled, cored and cut into 1/4-inch-thick slices ',
                          ],
                          name: 'red apples',
                          original:
                            '4 larges red apples, such as Golden Delicious, peeled, cored and cut into 1/4-inch-thick slices',
                          originalName:
                            's red apples, such as Golden Delicious, peeled, cored and cut into 1/4-inch-thick slices',
                          unit: 'large',
                          unitLong: 'larges',
                          unitShort: 'large',
                        },
                        {
                          aisle: 'Spices and Seasonings',
                          amount: 2,
                          id: 2010,
                          image: 'https://spoonacular.com/cdn/ingredients_100x100/cinnamon.jpg',
                          meta: [],
                          name: 'cinnamon',
                          original: '2 teaspoons cinnamon',
                          originalName: 'cinnamon',
                          unit: 'teaspoons',
                          unitLong: 'teaspoons',
                          unitShort: 'tsp',
                        },
                        {
                          aisle: 'Nut butters, Jams, and Honey',
                          amount: 2,
                          id: 19719,
                          image: 'https://spoonacular.com/cdn/ingredients_100x100/apricot-jam.jpg',
                          meta: ['melted'],
                          name: 'apricot preserves',
                          original: '2 tablespoons apricot preserves, melted and strained',
                          originalName: 'apricot preserves, melted and strained',
                          unit: 'tablespoons',
                          unitLong: 'tablespoons',
                          unitShort: 'Tbsp',
                        },
                      ],
                      title: 'Apricot Glazed Apple Tart',
                      unusedIngredients: [
                        {
                          aisle: 'Produce',
                          amount: 1,
                          id: 9003,
                          image: 'https://spoonacular.com/cdn/ingredients_100x100/apple.jpg',
                          meta: [],
                          name: 'apples',
                          original: 'apples',
                          originalName: 'apples',
                          unit: 'serving',
                          unitLong: 'serving',
                          unitShort: 'serving',
                        },
                      ],
                      usedIngredientCount: 0,
                      usedIngredients: [],
                    },
                  ],
                },
              },
              schema: resolver(
                v.pipe(
                  v.pipe(
                    v.array(
                      v.object({
                        id: v.pipe(v.number(), v.integer()),
                        image: v.pipe(v.string(), v.minCodePoints(1)),
                        imageType: v.pipe(v.string(), v.minCodePoints(1)),
                        likes: v.pipe(v.number(), v.integer()),
                        missedIngredientCount: v.pipe(v.number(), v.integer()),
                        missedIngredients: v.pipe(
                          v.array(
                            v.object({
                              aisle: v.pipe(v.string(), v.minCodePoints(1)),
                              amount: v.number(),
                              id: v.pipe(v.number(), v.integer()),
                              image: v.pipe(v.string(), v.minCodePoints(1)),
                              meta: v.optional(v.array(v.string())),
                              name: v.pipe(v.string(), v.minCodePoints(1)),
                              original: v.pipe(v.string(), v.minCodePoints(1)),
                              originalName: v.pipe(v.string(), v.minCodePoints(1)),
                              unit: v.pipe(v.string(), v.minCodePoints(0)),
                              unitLong: v.pipe(v.string(), v.minCodePoints(0)),
                              unitShort: v.pipe(v.string(), v.minCodePoints(0)),
                            }),
                          ),
                          v.minLength(0),
                          v.check((input) => new Set(input).size === input.length),
                        ),
                        title: v.pipe(v.string(), v.minCodePoints(1)),
                        unusedIngredients: v.pipe(v.array(v.object({})), v.minLength(0)),
                        usedIngredientCount: v.number(),
                        usedIngredients: v.pipe(
                          v.array(
                            v.object({
                              aisle: v.pipe(v.string(), v.minCodePoints(1)),
                              amount: v.number(),
                              id: v.pipe(v.number(), v.integer()),
                              image: v.pipe(v.string(), v.minCodePoints(1)),
                              meta: v.optional(v.array(v.string())),
                              name: v.pipe(v.string(), v.minCodePoints(1)),
                              original: v.pipe(v.string(), v.minCodePoints(1)),
                              originalName: v.pipe(v.string(), v.minCodePoints(1)),
                              unit: v.pipe(v.string(), v.minCodePoints(0)),
                              unitLong: v.pipe(v.string(), v.minCodePoints(0)),
                              unitShort: v.pipe(v.string(), v.minCodePoints(0)),
                            }),
                          ),
                          v.minLength(0),
                          v.check((input) => new Set(input).size === input.length),
                        ),
                      }),
                    ),
                    v.minLength(0),
                    v.check((input) => new Set(input).size === input.length),
                  ),
                  v.description(''),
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
      summary: 'Search Recipes by Ingredients',
      tags: ['recipes'],
    }),
    validator(
      'query',
      v.object({
        ingredients: v.optional(v.pipe(v.string(), v.metadata({ examples: ['carrots,tomatoes'] }))),
        number: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '10',
          ),
          v.metadata({ examples: [10], default: 10 }),
        ),
        limitLicense: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
          v.metadata({ examples: [true] }),
        ),
        ranking: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        ignorePantry: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.metadata({ examples: [false] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/recipes/findByNutrients',
    describeRoute({
      deprecated: false,
      description:
        'Find a set of recipes that adhere to the given nutritional limits. You may set limits for macronutrients (calories, protein, fat, and carbohydrate) and/or many micronutrients.',
      externalDocs: {
        description: 'Read entire docs',
        url: 'https://spoonacular.com/food-api/docs#Search-Recipes-by-Nutrients',
      },
      operationId: 'searchRecipesByNutrients',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: [
                    {
                      calories: 210,
                      carbs: '43g',
                      fat: '3g',
                      id: 90629,
                      image: 'https://spoonacular.com/recipeImages/90629-312x231.jpg',
                      imageType: 'jpg',
                      protein: '1g',
                      title: 'Baked Apples in White Wine',
                    },
                    {
                      calories: 226,
                      carbs: '33g',
                      fat: '10g',
                      id: 284420,
                      image: 'https://spoonacular.com/recipeImages/284420-312x231.jpg',
                      imageType: 'jpg',
                      protein: '2g',
                      title: 'Chocolate Silk Pie with Marshmallow Meringue',
                    },
                  ],
                },
              },
              schema: resolver(
                v.pipe(
                  v.pipe(
                    v.array(
                      v.object({
                        calories: v.number(),
                        carbs: v.pipe(v.string(), v.minCodePoints(1)),
                        fat: v.pipe(v.string(), v.minCodePoints(1)),
                        id: v.pipe(v.number(), v.integer()),
                        image: v.pipe(v.string(), v.minCodePoints(1)),
                        imageType: v.pipe(v.string(), v.minCodePoints(1)),
                        protein: v.pipe(v.string(), v.minCodePoints(1)),
                        title: v.pipe(v.string(), v.minCodePoints(1)),
                      }),
                    ),
                    v.minLength(0),
                    v.check((input) => new Set(input).size === input.length),
                  ),
                  v.description(''),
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
      summary: 'Search Recipes by Nutrients',
      tags: ['recipes'],
    }),
    validator(
      'query',
      v.object({
        minCarbs: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [10] }),
          ),
        ),
        maxCarbs: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [100] }),
          ),
        ),
        minProtein: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [10] }),
          ),
        ),
        maxProtein: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [100] }),
          ),
        ),
        minCalories: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [50] }),
          ),
        ),
        maxCalories: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [800] }),
          ),
        ),
        minFat: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        maxFat: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [100] }),
          ),
        ),
        minAlcohol: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [0] }),
          ),
        ),
        maxAlcohol: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [100] }),
          ),
        ),
        minCaffeine: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [0] }),
          ),
        ),
        maxCaffeine: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [100] }),
          ),
        ),
        minCopper: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [0] }),
          ),
        ),
        maxCopper: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [100] }),
          ),
        ),
        minCalcium: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [0] }),
          ),
        ),
        maxCalcium: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [100] }),
          ),
        ),
        minCholine: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [0] }),
          ),
        ),
        maxCholine: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [100] }),
          ),
        ),
        minCholesterol: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [0] }),
          ),
        ),
        maxCholesterol: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [100] }),
          ),
        ),
        minFluoride: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [0] }),
          ),
        ),
        maxFluoride: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [100] }),
          ),
        ),
        minSaturatedFat: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [0] }),
          ),
        ),
        maxSaturatedFat: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [100] }),
          ),
        ),
        minVitaminA: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [0] }),
          ),
        ),
        maxVitaminA: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [100] }),
          ),
        ),
        minVitaminC: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [0] }),
          ),
        ),
        maxVitaminC: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [100] }),
          ),
        ),
        minVitaminD: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [0] }),
          ),
        ),
        maxVitaminD: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [100] }),
          ),
        ),
        minVitaminE: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [0] }),
          ),
        ),
        maxVitaminE: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [100] }),
          ),
        ),
        minVitaminK: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [0] }),
          ),
        ),
        maxVitaminK: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [100] }),
          ),
        ),
        minVitaminB1: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [0] }),
          ),
        ),
        maxVitaminB1: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [100] }),
          ),
        ),
        minVitaminB2: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [0] }),
          ),
        ),
        maxVitaminB2: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [100] }),
          ),
        ),
        minVitaminB5: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [0] }),
          ),
        ),
        maxVitaminB5: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [100] }),
          ),
        ),
        minVitaminB3: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [0] }),
          ),
        ),
        maxVitaminB3: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [100] }),
          ),
        ),
        minVitaminB6: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [0] }),
          ),
        ),
        maxVitaminB6: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [100] }),
          ),
        ),
        minVitaminB12: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [0] }),
          ),
        ),
        maxVitaminB12: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [100] }),
          ),
        ),
        minFiber: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [0] }),
          ),
        ),
        maxFiber: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [100] }),
          ),
        ),
        minFolate: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [0] }),
          ),
        ),
        maxFolate: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [100] }),
          ),
        ),
        minFolicAcid: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [0] }),
          ),
        ),
        maxFolicAcid: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [100] }),
          ),
        ),
        minIodine: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [0] }),
          ),
        ),
        maxIodine: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [100] }),
          ),
        ),
        minIron: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [0] }),
          ),
        ),
        maxIron: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [100] }),
          ),
        ),
        minMagnesium: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [0] }),
          ),
        ),
        maxMagnesium: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [100] }),
          ),
        ),
        minManganese: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [0] }),
          ),
        ),
        maxManganese: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [100] }),
          ),
        ),
        minPhosphorus: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [0] }),
          ),
        ),
        maxPhosphorus: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [100] }),
          ),
        ),
        minPotassium: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [0] }),
          ),
        ),
        maxPotassium: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [100] }),
          ),
        ),
        minSelenium: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [0] }),
          ),
        ),
        maxSelenium: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [100] }),
          ),
        ),
        minSodium: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [0] }),
          ),
        ),
        maxSodium: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [100] }),
          ),
        ),
        minSugar: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [0] }),
          ),
        ),
        maxSugar: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [100] }),
          ),
        ),
        minZinc: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [0] }),
          ),
        ),
        maxZinc: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.metadata({ examples: [100] }),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0, maximum: 900 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
            v.maxValue(900),
          ),
        ),
        number: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '10',
          ),
          v.metadata({ examples: [10], default: 10 }),
        ),
        random: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: [false] }),
          ),
        ),
        limitLicense: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
          v.metadata({ examples: [true] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/recipes/guessNutrition',
    describeRoute({
      deprecated: false,
      description: 'Estimate the macronutrients of a dish based on its title.',
      externalDocs: {
        description: 'Read entire docs',
        url: 'https://spoonacular.com/food-api/docs#Guess-Nutrition-by-Dish-Name',
      },
      operationId: 'guessNutritionByDishName',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: {
                    calories: {
                      confidenceRange95Percent: { max: 574.07, min: 389.92 },
                      standardDeviation: 148.55,
                      unit: 'calories',
                      value: 428,
                    },
                    carbs: {
                      confidenceRange95Percent: { max: 78.19, min: 55.54 },
                      standardDeviation: 18.27,
                      unit: 'g',
                      value: 65,
                    },
                    fat: {
                      confidenceRange95Percent: { max: 19.2, min: 12.27 },
                      standardDeviation: 5.59,
                      unit: 'g',
                      value: 16,
                    },
                    protein: {
                      confidenceRange95Percent: { max: 29.31, min: 8.12 },
                      standardDeviation: 17.09,
                      unit: 'g',
                      value: 13,
                    },
                    recipesUsed: 10,
                  },
                },
              },
              schema: resolver(
                v.pipe(
                  v.object({
                    calories: v.object({
                      confidenceRange95Percent: v.object({ max: v.number(), min: v.number() }),
                      standardDeviation: v.number(),
                      unit: v.pipe(v.string(), v.minCodePoints(1)),
                      value: v.number(),
                    }),
                    carbs: v.object({
                      confidenceRange95Percent: v.object({ max: v.number(), min: v.number() }),
                      standardDeviation: v.number(),
                      unit: v.pipe(v.string(), v.minCodePoints(1)),
                      value: v.number(),
                    }),
                    fat: v.object({
                      confidenceRange95Percent: v.object({ max: v.number(), min: v.number() }),
                      standardDeviation: v.number(),
                      unit: v.pipe(v.string(), v.minCodePoints(1)),
                      value: v.number(),
                    }),
                    protein: v.object({
                      confidenceRange95Percent: v.object({ max: v.number(), min: v.number() }),
                      standardDeviation: v.number(),
                      unit: v.pipe(v.string(), v.minCodePoints(1)),
                      value: v.number(),
                    }),
                    recipesUsed: v.pipe(v.number(), v.integer()),
                  }),
                  v.description(''),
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
      summary: 'Guess Nutrition by Dish Name',
      tags: ['recipes'],
    }),
    validator(
      'query',
      v.object({
        title: v.pipe(v.string(), v.metadata({ examples: ['Spaghetti Aglio et Olio'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/recipes/informationBulk',
    describeRoute({
      deprecated: false,
      description:
        'Get information about multiple recipes at once. This is equivalent to calling the Get Recipe Information endpoint multiple times, but faster.',
      externalDocs: {
        description: 'Read entire docs',
        url: 'https://spoonacular.com/food-api/docs#Get-Recipe-Information-Bulk',
      },
      operationId: 'getRecipeInformationBulk',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: [
                    {
                      aggregateLikes: 209,
                      analyzedInstructions: [],
                      cheap: false,
                      creditsText: 'Full Belly Sisters',
                      cuisines: [],
                      dairyFree: false,
                      diets: [],
                      dishTypes: ['lunch', 'main course', 'main dish', 'dinner'],
                      extendedIngredients: [
                        {
                          aisle: 'Milk, Eggs, Other Dairy',
                          amount: 1,
                          consitency: 'solid',
                          id: 1001,
                          image: 'butter-sliced.jpg',
                          measures: {
                            metric: { amount: 1, unitLong: 'Tbsp', unitShort: 'Tbsp' },
                            us: { amount: 1, unitLong: 'Tbsp', unitShort: 'Tbsp' },
                          },
                          meta: [],
                          name: 'butter',
                          original: '1 tbsp butter',
                          originalName: 'butter',
                          unit: 'tbsp',
                        },
                        {
                          aisle: 'Produce',
                          amount: 2,
                          consitency: 'solid',
                          id: 10011135,
                          image: 'cauliflower.jpg',
                          measures: {
                            metric: { amount: 473.176, unitLong: 'milliliters', unitShort: 'ml' },
                            us: { amount: 2, unitLong: 'cups', unitShort: 'cups' },
                          },
                          meta: ['frozen', 'thawed', 'cut into bite-sized pieces'],
                          name: 'cauliflower florets',
                          original:
                            'about 2 cups frozen cauliflower florets, thawed, cut into bite-sized pieces',
                          originalName:
                            'about frozen cauliflower florets, thawed, cut into bite-sized pieces',
                          unit: 'cups',
                        },
                        {
                          aisle: 'Cheese',
                          amount: 2,
                          consitency: 'solid',
                          id: 1041009,
                          image: 'cheddar-cheese.png',
                          measures: {
                            metric: { amount: 2, unitLong: 'Tbsps', unitShort: 'Tbsps' },
                            us: { amount: 2, unitLong: 'Tbsps', unitShort: 'Tbsps' },
                          },
                          meta: ['grated', '(I used romano)'],
                          name: 'cheese',
                          original: '2 tbsp grated cheese (I used romano)',
                          originalName: 'grated cheese (I used romano)',
                          unit: 'tbsp',
                        },
                        {
                          aisle: 'Oil, Vinegar, Salad Dressing',
                          amount: 1,
                          consitency: 'liquid',
                          id: 1034053,
                          image: 'olive-oil.jpg',
                          measures: {
                            metric: { amount: 1, unitLong: 'Tbsp', unitShort: 'Tbsp' },
                            us: { amount: 1, unitLong: 'Tbsp', unitShort: 'Tbsp' },
                          },
                          meta: [],
                          name: 'extra virgin olive oil',
                          original: '1-2 tbsp extra virgin olive oil',
                          originalName: 'extra virgin olive oil',
                          unit: 'tbsp',
                        },
                        {
                          aisle: 'Produce',
                          amount: 5,
                          consitency: 'solid',
                          id: 11215,
                          image: 'garlic.jpg',
                          measures: {
                            metric: { amount: 5, unitLong: 'cloves', unitShort: 'cloves' },
                            us: { amount: 5, unitLong: 'cloves', unitShort: 'cloves' },
                          },
                          meta: [],
                          name: 'garlic',
                          original: '5-6 cloves garlic',
                          originalName: 'garlic',
                          unit: 'cloves',
                        },
                        {
                          aisle: 'Pasta and Rice',
                          amount: 6,
                          consitency: 'solid',
                          id: 20420,
                          image: 'fusilli.jpg',
                          measures: {
                            metric: { amount: 170.097, unitLong: 'grams', unitShort: 'g' },
                            us: { amount: 6, unitLong: 'ounces', unitShort: 'oz' },
                          },
                          meta: ['(I used linguine)'],
                          name: 'pasta',
                          original: '6-8 ounces pasta (I used linguine)',
                          originalName: 'pasta (I used linguine)',
                          unit: 'ounces',
                        },
                        {
                          aisle: 'Spices and Seasonings',
                          amount: 2,
                          consitency: 'solid',
                          id: 1032009,
                          image: 'red-pepper-flakes.jpg',
                          measures: {
                            metric: { amount: 2, unitLong: 'pinches', unitShort: 'pinches' },
                            us: { amount: 2, unitLong: 'pinches', unitShort: 'pinches' },
                          },
                          meta: ['red'],
                          name: 'red pepper flakes',
                          original: 'couple of pinches red pepper flakes, optional',
                          originalName: 'couple of red pepper flakes, optional',
                          unit: 'pinches',
                        },
                        {
                          aisle: 'Spices and Seasonings',
                          amount: 2,
                          consitency: 'solid',
                          id: 1102047,
                          image: 'salt-and-pepper.jpg',
                          measures: {
                            metric: { amount: 2, unitLong: 'servings', unitShort: 'servings' },
                            us: { amount: 2, unitLong: 'servings', unitShort: 'servings' },
                          },
                          meta: ['to taste'],
                          name: 'salt and pepper',
                          original: 'salt and pepper, to taste',
                          originalName: 'salt and pepper, to taste',
                          unit: 'servings',
                        },
                        {
                          aisle: 'Produce',
                          amount: 3,
                          consitency: 'solid',
                          id: 11291,
                          image: 'spring-onions.jpg',
                          measures: {
                            metric: { amount: 3, unitLong: '', unitShort: '' },
                            us: { amount: 3, unitLong: '', unitShort: '' },
                          },
                          meta: ['white', 'green', 'separated', 'chopped'],
                          name: 'scallions',
                          original: '3 scallions, chopped, white and green parts separated',
                          originalName: 'scallions, chopped, white and green parts separated',
                          unit: '',
                        },
                        {
                          aisle: 'Alcoholic Beverages',
                          amount: 2,
                          consitency: 'liquid',
                          id: 14106,
                          image: 'white-wine.jpg',
                          measures: {
                            metric: { amount: 2, unitLong: 'Tbsps', unitShort: 'Tbsps' },
                            us: { amount: 2, unitLong: 'Tbsps', unitShort: 'Tbsps' },
                          },
                          meta: ['white'],
                          name: 'white wine',
                          original: '2-3 tbsp white wine',
                          originalName: 'white wine',
                          unit: 'tbsp',
                        },
                        {
                          aisle: 'Pasta and Rice',
                          amount: 0.25,
                          consitency: 'solid',
                          id: 99025,
                          image: 'breadcrumbs.jpg',
                          measures: {
                            metric: { amount: 59.147, unitLong: 'milliliters', unitShort: 'ml' },
                            us: { amount: 0.25, unitLong: 'cups', unitShort: 'cups' },
                          },
                          meta: ['whole wheat', '(I used panko)'],
                          name: 'whole wheat bread crumbs',
                          original: '1/4 cup whole wheat bread crumbs (I used panko)',
                          originalName: 'whole wheat bread crumbs (I used panko)',
                          unit: 'cup',
                        },
                      ],
                      gaps: 'no',
                      glutenFree: false,
                      healthScore: 19,
                      id: 716429,
                      image: 'https://spoonacular.com/recipeImages/716429-556x370.jpg',
                      imageType: 'jpg',
                      instructions: '',
                      ketogenic: false,
                      license: 'CC BY-SA 3.0',
                      lowFodmap: false,
                      occasions: [],
                      pricePerServing: 163.15,
                      readyInMinutes: 45,
                      servings: 2,
                      sourceName: 'Full Belly Sisters',
                      sourceUrl:
                        'http://fullbellysisters.blogspot.com/2012/06/pasta-with-garlic-scallions-cauliflower.html',
                      spoonacularScore: 83,
                      spoonacularSourceUrl:
                        'https://spoonacular.com/pasta-with-garlic-scallions-cauliflower-breadcrumbs-716429',
                      summary:
                        'Pasta with Garlic, Scallions, Cauliflower & Breadcrumbs might be a good recipe to expand your main course repertoire. One portion of this dish contains approximately &lt;b&gt;19g of protein &lt;/b&gt;,  &lt;b&gt;20g of fat &lt;/b&gt;, and a total of  &lt;b&gt;584 calories &lt;/b&gt;. For  &lt;b&gt;$1.63 per serving &lt;/b&gt;, this recipe  &lt;b&gt;covers 23% &lt;/b&gt; of your daily requirements of vitamins and minerals. This recipe serves 2. It is brought to you by fullbellysisters.blogspot.com. 209 people were glad they tried this recipe. A mixture of scallions, salt and pepper, white wine, and a handful of other ingredients are all it takes to make this recipe so scrumptious. From preparation to the plate, this recipe takes approximately  &lt;b&gt;45 minutes &lt;/b&gt;. All things considered, we decided this recipe  &lt;b&gt;deserves a spoonacular score of 83% &lt;/b&gt;. This score is awesome. If you like this recipe, take a look at these similar recipes: &lt;a href="https://spoonacular.com/recipes/cauliflower-gratin-with-garlic-breadcrumbs-318375">Cauliflower Gratin with Garlic Breadcrumbs&lt;/a&gt;, &lt; href="https://spoonacular.com/recipes/pasta-with-cauliflower-sausage-breadcrumbs-30437">Pasta With Cauliflower, Sausage, & Breadcrumbs&lt;/a&gt;, and &lt;a href="https://spoonacular.com/recipes/pasta-with-roasted-cauliflower-parsley-and-breadcrumbs-30738">Pasta With Roasted Cauliflower, Parsley, And Breadcrumbs&lt;/a&gt;.',
                      sustainable: false,
                      title: 'Pasta with Garlic, Scallions, Cauliflower & Breadcrumbs',
                      vegan: false,
                      vegetarian: false,
                      veryHealthy: false,
                      veryPopular: false,
                      weightWatcherSmartPoints: 17,
                      whole30: false,
                      winePairing: {
                        pairedWines: ['chardonnay', 'gruener veltliner', 'sauvignon blanc'],
                        pairingText:
                          'Chardonnay, Gruener Veltliner, and Sauvignon Blanc are great choices for Pasta. Sauvignon Blanc and Gruner Veltliner both have herby notes that complement salads with enough acid to match tart vinaigrettes, while a Chardonnay can be a good pick for creamy salad dressings. The Buddha Kat Winery Chardonnay with a 4 out of 5 star rating seems like a good match. It costs about 25 dollars per bottle.',
                        productMatches: [
                          {
                            averageRating: 0.8,
                            description:
                              'We barrel ferment our Chardonnay and age it in a mix of Oak and Stainless. Giving this light bodied wine modest oak character, a delicate floral aroma, and a warming finish.',
                            id: 469199,
                            imageUrl: 'https://spoonacular.com/productImages/469199-312x231.jpg',
                            link: 'https://www.amazon.com/2015-Buddha-Kat-Winery-Chardonnay/dp/B00OSAVVM4?tag=spoonacular-20',
                            price: '$25.0',
                            ratingCount: 1,
                            score: 0.55,
                            title: 'Buddha Kat Winery Chardonnay',
                          },
                        ],
                      },
                    },
                  ],
                },
              },
              schema: resolver(
                v.pipe(
                  v.pipe(
                    v.array(
                      v.object({
                        aggregateLikes: v.pipe(v.number(), v.integer()),
                        analyzedInstructions: v.array(v.string()),
                        cheap: v.boolean(),
                        creditsText: v.pipe(v.string(), v.minCodePoints(1)),
                        cuisines: v.array(v.string()),
                        dairyFree: v.boolean(),
                        diets: v.array(v.string()),
                        dishTypes: v.array(v.string()),
                        extendedIngredients: v.pipe(
                          v.array(
                            v.object({
                              aisle: v.pipe(v.string(), v.minCodePoints(1)),
                              amount: v.number(),
                              consitency: v.pipe(v.string(), v.minCodePoints(1)),
                              id: v.pipe(v.number(), v.integer()),
                              image: v.pipe(v.string(), v.minCodePoints(1)),
                              measures: v.optional(
                                v.object({
                                  metric: v.object({
                                    amount: v.number(),
                                    unitLong: v.pipe(v.string(), v.minCodePoints(0)),
                                    unitShort: v.pipe(v.string(), v.minCodePoints(0)),
                                  }),
                                  us: v.object({
                                    amount: v.number(),
                                    unitLong: v.pipe(v.string(), v.minCodePoints(0)),
                                    unitShort: v.pipe(v.string(), v.minCodePoints(0)),
                                  }),
                                }),
                              ),
                              meta: v.optional(v.array(v.string())),
                              name: v.pipe(v.string(), v.minCodePoints(1)),
                              original: v.pipe(v.string(), v.minCodePoints(1)),
                              originalName: v.pipe(v.string(), v.minCodePoints(1)),
                              unit: v.pipe(v.string(), v.minCodePoints(0)),
                            }),
                          ),
                          v.minLength(0),
                          v.check((input) => new Set(input).size === input.length),
                        ),
                        gaps: v.pipe(v.string(), v.minCodePoints(1)),
                        glutenFree: v.boolean(),
                        healthScore: v.number(),
                        id: v.pipe(v.number(), v.integer()),
                        image: v.pipe(v.string(), v.minCodePoints(1)),
                        imageType: v.pipe(v.string(), v.minCodePoints(1)),
                        instructions: v.string(),
                        ketogenic: v.boolean(),
                        license: v.pipe(v.string(), v.minCodePoints(1)),
                        lowFodmap: v.boolean(),
                        occasions: v.array(v.string()),
                        pricePerServing: v.number(),
                        readyInMinutes: v.pipe(v.number(), v.integer()),
                        servings: v.number(),
                        sourceName: v.pipe(v.string(), v.minCodePoints(1)),
                        sourceUrl: v.pipe(v.string(), v.minCodePoints(1)),
                        spoonacularScore: v.number(),
                        spoonacularSourceUrl: v.pipe(v.string(), v.minCodePoints(1)),
                        summary: v.pipe(v.string(), v.minCodePoints(1)),
                        sustainable: v.boolean(),
                        title: v.pipe(v.string(), v.minCodePoints(1)),
                        vegan: v.boolean(),
                        vegetarian: v.boolean(),
                        veryHealthy: v.boolean(),
                        veryPopular: v.boolean(),
                        weightWatcherSmartPoints: v.number(),
                        whole30: v.boolean(),
                        winePairing: v.object({
                          pairedWines: v.array(v.string()),
                          pairingText: v.pipe(v.string(), v.minCodePoints(1)),
                          productMatches: v.pipe(
                            v.array(
                              v.object({
                                averageRating: v.number(),
                                description: v.pipe(v.string(), v.minCodePoints(1)),
                                id: v.pipe(v.number(), v.integer()),
                                imageUrl: v.pipe(v.string(), v.minCodePoints(1)),
                                link: v.pipe(v.string(), v.minCodePoints(1)),
                                price: v.pipe(v.string(), v.minCodePoints(1)),
                                ratingCount: v.pipe(v.number(), v.integer()),
                                score: v.number(),
                                title: v.pipe(v.string(), v.minCodePoints(1)),
                              }),
                            ),
                            v.minLength(0),
                            v.check((input) => new Set(input).size === input.length),
                          ),
                        }),
                      }),
                    ),
                    v.minLength(0),
                    v.check((input) => new Set(input).size === input.length),
                  ),
                  v.description(''),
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
      summary: 'Get Recipe Information Bulk',
      tags: ['recipes'],
    }),
    validator(
      'query',
      v.object({
        ids: v.pipe(v.string(), v.metadata({ examples: ['715538,716429'] })),
        includeNutrition: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/recipes/parseIngredients',
    describeRoute({
      deprecated: false,
      description: 'Extract an ingredient from plain text.',
      externalDocs: {
        description: 'Read entire docs',
        url: 'https://spoonacular.com/food-api/docs#Parse-Ingredients',
      },
      operationId: 'parseIngredients',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: [
                    {
                      aisle: 'Tea and Coffee',
                      amount: 1,
                      consistency: 'solid',
                      estimatedCost: { unit: 'US Cents', value: 1786.86 },
                      id: 10014355,
                      image: 'green-tea-leaves.jpg',
                      meta: ['green'],
                      name: 'tea',
                      nameClean: 'green tea',
                      nutrition: {
                        caloricBreakdown: { percentCarbs: 100, percentFat: 0, percentProtein: 0 },
                        flavonoids: [
                          { amount: 0, name: 'Cyanidin', unit: '' },
                          { amount: 0, name: 'Petunidin', unit: '' },
                          { amount: 0, name: 'Delphinidin', unit: '' },
                          { amount: 0, name: 'Malvidin', unit: '' },
                          { amount: 0, name: 'Pelargonidin', unit: '' },
                          { amount: 0, name: 'Peonidin', unit: '' },
                          { amount: 3.56, name: 'Catechin', unit: 'mg' },
                          { amount: 19, name: 'Epigallocatechin', unit: 'mg' },
                          { amount: 5.03, name: 'Epicatechin', unit: 'mg' },
                          { amount: 13.83, name: 'Epicatechin 3-gallate', unit: 'mg' },
                          { amount: 22.09, name: 'Epigallocatechin 3-gallate', unit: 'mg' },
                          { amount: 3.73, name: 'Theaflavin', unit: 'mg' },
                          { amount: 191.87, name: 'Thearubigins', unit: 'mg' },
                          { amount: 0, name: 'Eriodictyol', unit: '' },
                          { amount: 0, name: 'Hesperetin', unit: '' },
                          { amount: 0, name: 'Naringenin', unit: '' },
                          { amount: 0, name: 'Apigenin', unit: 'mg' },
                          { amount: 0, name: 'Luteolin', unit: 'mg' },
                          { amount: 0, name: 'Isorhamnetin', unit: '' },
                          { amount: 3.33, name: 'Kaempferol', unit: 'mg' },
                          { amount: 1.06, name: 'Myricetin', unit: 'mg' },
                          { amount: 5.17, name: 'Quercetin', unit: 'mg' },
                          { amount: 4.13, name: "Theaflavin-3,3'-digallate", unit: 'mg' },
                          { amount: 3.56, name: "Theaflavin-3'-gallate", unit: 'mg' },
                          { amount: 0, name: 'Theaflavin-3-gallate', unit: '' },
                          { amount: 2.95, name: 'Gallocatechin', unit: 'mg' },
                        ],
                        nutrients: [
                          {
                            amount: 2.36,
                            name: 'Calories',
                            percentOfDailyNeeds: 0.12,
                            unit: 'kcal',
                          },
                          { amount: 0, name: 'Fat', percentOfDailyNeeds: 0, unit: 'g' },
                          {
                            amount: 0,
                            name: 'Saturated Fat',
                            percentOfDailyNeeds: 0.03,
                            unit: 'g',
                          },
                          {
                            amount: 0.71,
                            name: 'Carbohydrates',
                            percentOfDailyNeeds: 0.24,
                            unit: 'g',
                          },
                          {
                            amount: 0.71,
                            name: 'Net Carbohydrates',
                            percentOfDailyNeeds: 0.26,
                            unit: 'g',
                          },
                          { amount: 0, name: 'Sugar', percentOfDailyNeeds: 0, unit: 'g' },
                          { amount: 0, name: 'Cholesterol', percentOfDailyNeeds: 0, unit: 'mg' },
                          { amount: 7.08, name: 'Sodium', percentOfDailyNeeds: 0.31, unit: 'mg' },
                          {
                            amount: 47.2,
                            name: 'Caffeine',
                            percentOfDailyNeeds: 15.73,
                            unit: 'mg',
                          },
                          { amount: 0, name: 'Protein', percentOfDailyNeeds: 0, unit: 'g' },
                          {
                            amount: 0.52,
                            name: 'Manganese',
                            percentOfDailyNeeds: 25.84,
                            unit: 'mg',
                          },
                          { amount: 11.8, name: 'Folate', percentOfDailyNeeds: 2.95, unit: 'µg' },
                          {
                            amount: 87.32,
                            name: 'Potassium',
                            percentOfDailyNeeds: 2.49,
                            unit: 'mg',
                          },
                          {
                            amount: 0.03,
                            name: 'Vitamin B2',
                            percentOfDailyNeeds: 1.94,
                            unit: 'mg',
                          },
                          {
                            amount: 7.08,
                            name: 'Magnesium',
                            percentOfDailyNeeds: 1.77,
                            unit: 'mg',
                          },
                          { amount: 0.02, name: 'Copper', percentOfDailyNeeds: 1.18, unit: 'mg' },
                        ],
                        properties: [
                          { amount: 0, name: 'Glycemic Index', unit: '' },
                          { amount: 0, name: 'Glycemic Load', unit: '' },
                        ],
                        weightPerServing: { amount: 236, unit: 'g' },
                      },
                      original: '1 cup green tea',
                      originalName: 'green tea',
                      possibleUnits: ['g', 'oz', 'fluid ounce', 'cup'],
                      unit: 'cup',
                      unitLong: 'cup',
                      unitShort: 'cup',
                    },
                  ],
                },
              },
              schema: resolver(
                v.pipe(
                  v.pipe(
                    v.array(
                      v.object({
                        aisle: v.pipe(v.string(), v.minCodePoints(1)),
                        amount: v.number(),
                        consistency: v.pipe(v.string(), v.minCodePoints(1)),
                        estimatedCost: v.object({
                          unit: v.pipe(v.string(), v.minCodePoints(1)),
                          value: v.number(),
                        }),
                        id: v.pipe(v.number(), v.integer()),
                        image: v.pipe(v.string(), v.minCodePoints(1)),
                        meta: v.array(v.string()),
                        name: v.pipe(v.string(), v.minCodePoints(1)),
                        nameClean: v.pipe(v.string(), v.minCodePoints(1)),
                        nutrition: v.object({
                          caloricBreakdown: v.object({
                            percentCarbs: v.number(),
                            percentFat: v.number(),
                            percentProtein: v.number(),
                          }),
                          flavonoids: v.pipe(
                            v.array(
                              v.object({
                                amount: v.number(),
                                name: v.pipe(v.string(), v.minCodePoints(1)),
                                unit: v.string(),
                              }),
                            ),
                            v.minLength(0),
                            v.check((input) => new Set(input).size === input.length),
                          ),
                          nutrients: v.pipe(
                            v.array(
                              v.object({
                                amount: v.number(),
                                name: v.pipe(v.string(), v.minCodePoints(1)),
                                percentOfDailyNeeds: v.number(),
                                unit: v.pipe(v.string(), v.minCodePoints(1)),
                              }),
                            ),
                            v.minLength(0),
                            v.check((input) => new Set(input).size === input.length),
                          ),
                          properties: v.pipe(
                            v.array(
                              v.object({
                                amount: v.number(),
                                name: v.pipe(v.string(), v.minCodePoints(1)),
                                unit: v.string(),
                              }),
                            ),
                            v.minLength(0),
                            v.check((input) => new Set(input).size === input.length),
                          ),
                          weightPerServing: v.object({
                            amount: v.number(),
                            unit: v.pipe(v.string(), v.minCodePoints(1)),
                          }),
                        }),
                        original: v.pipe(v.string(), v.minCodePoints(1)),
                        originalName: v.pipe(v.string(), v.minCodePoints(1)),
                        possibleUnits: v.array(v.string()),
                        unit: v.pipe(v.string(), v.minCodePoints(1)),
                        unitLong: v.pipe(v.string(), v.minCodePoints(1)),
                        unitShort: v.pipe(v.string(), v.minCodePoints(1)),
                      }),
                    ),
                    v.minLength(0),
                    v.check((input) => new Set(input).size === input.length),
                  ),
                  v.description(''),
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
      summary: 'Parse Ingredients',
      tags: ['recipes'],
    }),
    validator(
      'query',
      v.partial(
        v.object({ language: v.pipe(v.picklist(['en', 'de']), v.metadata({ examples: ['en'] })) }),
      ),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'content-type': v.pipe(
            v.picklist([
              'application/x-www-form-urlencoded',
              'application/json',
              'multipart/form-data',
            ]),
            v.metadata({ examples: ['application/json'] }),
          ),
        }),
      ),
    ),
    validator('form', v.string()),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/recipes/queries/analyze',
    describeRoute({
      deprecated: false,
      description: 'Parse a recipe search query to find out its intention.',
      externalDocs: {
        description: 'Read entire docs',
        url: 'https://spoonacular.com/food-api/docs#Analyze-a-Recipe-Search-Query',
      },
      operationId: 'analyzeARecipeSearchQuery',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: {
                    cuisines: [],
                    dishes: [
                      {
                        image: 'https://spoonacular.com/cdn/ingredients_100x100/salmon.png',
                        name: 'salmon',
                      },
                    ],
                    ingredients: [
                      { image: 'fusilli.jpg', include: true, name: 'fusilli' },
                      { image: 'nuts-mixed.jpg', include: false, name: 'nuts mixed' },
                    ],
                    modifiers: [],
                  },
                },
              },
              schema: resolver(
                v.pipe(
                  v.object({
                    cuisines: v.array(v.string()),
                    dishes: v.pipe(
                      v.array(
                        v.object({
                          image: v.pipe(v.string(), v.minCodePoints(1)),
                          name: v.pipe(v.string(), v.minCodePoints(1)),
                        }),
                      ),
                      v.minLength(0),
                      v.check((input) => new Set(input).size === input.length),
                    ),
                    ingredients: v.pipe(
                      v.array(
                        v.object({
                          image: v.pipe(v.string(), v.minCodePoints(1)),
                          include: v.boolean(),
                          name: v.pipe(v.string(), v.minCodePoints(1)),
                        }),
                      ),
                      v.minLength(0),
                      v.check((input) => new Set(input).size === input.length),
                    ),
                    modifiers: v.array(v.string()),
                  }),
                  v.description(''),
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
      summary: 'Analyze a Recipe Search Query',
      tags: ['recipes'],
    }),
    validator(
      'query',
      v.object({
        q: v.pipe(v.string(), v.metadata({ examples: ['salmon with fusilli and no nuts'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/recipes/quickAnswer',
    describeRoute({
      deprecated: false,
      description: 'Answer a nutrition related natural language question.',
      externalDocs: {
        description: 'Read entire docs',
        url: 'https://spoonacular.com/food-api/docs#Quick-Answer',
      },
      operationId: 'quickAnswer',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: {
                    answer:
                      'There are 16.74 mg of Vitamin C in 2 apples. This covers about 20% of your daily needs of Vitamin C.',
                    image: 'https://spoonacular.com/cdn/ingredients_100x100/apple.jpg',
                  },
                },
              },
              schema: resolver(
                v.pipe(
                  v.object({
                    answer: v.pipe(v.string(), v.minCodePoints(1)),
                    image: v.pipe(v.string(), v.minCodePoints(1)),
                  }),
                  v.description(''),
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
      summary: 'Quick Answer',
      tags: ['recipes'],
    }),
    validator(
      'query',
      v.object({
        q: v.pipe(v.string(), v.metadata({ examples: ['How much vitamin c is in 2 apples?'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/recipes/random',
    describeRoute({
      deprecated: false,
      description:
        'Find random (popular) recipes. If you need to filter recipes by diet, nutrition etc. you might want to consider using the complex recipe search endpoint and set the sort request parameter to random.',
      externalDocs: {
        description: 'Read entire docs',
        url: 'https://spoonacular.com/food-api/docs#Get-Random-Recipes',
      },
      operationId: 'getRandomRecipes',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: {
                    recipes: [
                      {
                        aggregateLikes: 209,
                        analyzedInstructions: [],
                        cheap: false,
                        creditsText: 'Full Belly Sisters',
                        cuisines: [],
                        dairyFree: false,
                        diets: [],
                        dishTypes: ['lunch', 'main course', 'main dish', 'dinner'],
                        extendedIngredients: [
                          {
                            aisle: 'Milk, Eggs, Other Dairy',
                            amount: 1,
                            consitency: 'solid',
                            id: 1001,
                            image: 'butter-sliced.jpg',
                            measures: {
                              metric: { amount: 1, unitLong: 'Tbsp', unitShort: 'Tbsp' },
                              us: { amount: 1, unitLong: 'Tbsp', unitShort: 'Tbsp' },
                            },
                            meta: [],
                            name: 'butter',
                            original: '1 tbsp butter',
                            originalName: 'butter',
                            unit: 'tbsp',
                          },
                          {
                            aisle: 'Produce',
                            amount: 2,
                            consitency: 'solid',
                            id: 10011135,
                            image: 'cauliflower.jpg',
                            measures: {
                              metric: { amount: 473.176, unitLong: 'milliliters', unitShort: 'ml' },
                              us: { amount: 2, unitLong: 'cups', unitShort: 'cups' },
                            },
                            meta: ['frozen', 'thawed', 'cut into bite-sized pieces'],
                            name: 'cauliflower florets',
                            original:
                              'about 2 cups frozen cauliflower florets, thawed, cut into bite-sized pieces',
                            originalName:
                              'about frozen cauliflower florets, thawed, cut into bite-sized pieces',
                            unit: 'cups',
                          },
                          {
                            aisle: 'Cheese',
                            amount: 2,
                            consitency: 'solid',
                            id: 1041009,
                            image: 'cheddar-cheese.png',
                            measures: {
                              metric: { amount: 2, unitLong: 'Tbsps', unitShort: 'Tbsps' },
                              us: { amount: 2, unitLong: 'Tbsps', unitShort: 'Tbsps' },
                            },
                            meta: ['grated', '(I used romano)'],
                            name: 'cheese',
                            original: '2 tbsp grated cheese (I used romano)',
                            originalName: 'grated cheese (I used romano)',
                            unit: 'tbsp',
                          },
                          {
                            aisle: 'Oil, Vinegar, Salad Dressing',
                            amount: 1,
                            consitency: 'liquid',
                            id: 1034053,
                            image: 'olive-oil.jpg',
                            measures: {
                              metric: { amount: 1, unitLong: 'Tbsp', unitShort: 'Tbsp' },
                              us: { amount: 1, unitLong: 'Tbsp', unitShort: 'Tbsp' },
                            },
                            meta: [],
                            name: 'extra virgin olive oil',
                            original: '1-2 tbsp extra virgin olive oil',
                            originalName: 'extra virgin olive oil',
                            unit: 'tbsp',
                          },
                          {
                            aisle: 'Produce',
                            amount: 5,
                            consitency: 'solid',
                            id: 11215,
                            image: 'garlic.jpg',
                            measures: {
                              metric: { amount: 5, unitLong: 'cloves', unitShort: 'cloves' },
                              us: { amount: 5, unitLong: 'cloves', unitShort: 'cloves' },
                            },
                            meta: [],
                            name: 'garlic',
                            original: '5-6 cloves garlic',
                            originalName: 'garlic',
                            unit: 'cloves',
                          },
                          {
                            aisle: 'Pasta and Rice',
                            amount: 6,
                            consitency: 'solid',
                            id: 20420,
                            image: 'fusilli.jpg',
                            measures: {
                              metric: { amount: 170.097, unitLong: 'grams', unitShort: 'g' },
                              us: { amount: 6, unitLong: 'ounces', unitShort: 'oz' },
                            },
                            meta: ['(I used linguine)'],
                            name: 'pasta',
                            original: '6-8 ounces pasta (I used linguine)',
                            originalName: 'pasta (I used linguine)',
                            unit: 'ounces',
                          },
                          {
                            aisle: 'Spices and Seasonings',
                            amount: 2,
                            consitency: 'solid',
                            id: 1032009,
                            image: 'red-pepper-flakes.jpg',
                            measures: {
                              metric: { amount: 2, unitLong: 'pinches', unitShort: 'pinches' },
                              us: { amount: 2, unitLong: 'pinches', unitShort: 'pinches' },
                            },
                            meta: ['red'],
                            name: 'red pepper flakes',
                            original: 'couple of pinches red pepper flakes, optional',
                            originalName: 'couple of red pepper flakes, optional',
                            unit: 'pinches',
                          },
                          {
                            aisle: 'Spices and Seasonings',
                            amount: 2,
                            consitency: 'solid',
                            id: 1102047,
                            image: 'salt-and-pepper.jpg',
                            measures: {
                              metric: { amount: 2, unitLong: 'servings', unitShort: 'servings' },
                              us: { amount: 2, unitLong: 'servings', unitShort: 'servings' },
                            },
                            meta: ['to taste'],
                            name: 'salt and pepper',
                            original: 'salt and pepper, to taste',
                            originalName: 'salt and pepper, to taste',
                            unit: 'servings',
                          },
                          {
                            aisle: 'Produce',
                            amount: 3,
                            consitency: 'solid',
                            id: 11291,
                            image: 'spring-onions.jpg',
                            measures: {
                              metric: { amount: 3, unitLong: '', unitShort: '' },
                              us: { amount: 3, unitLong: '', unitShort: '' },
                            },
                            meta: ['white', 'green', 'separated', 'chopped'],
                            name: 'scallions',
                            original: '3 scallions, chopped, white and green parts separated',
                            originalName: 'scallions, chopped, white and green parts separated',
                            unit: '',
                          },
                          {
                            aisle: 'Alcoholic Beverages',
                            amount: 2,
                            consitency: 'liquid',
                            id: 14106,
                            image: 'white-wine.jpg',
                            measures: {
                              metric: { amount: 2, unitLong: 'Tbsps', unitShort: 'Tbsps' },
                              us: { amount: 2, unitLong: 'Tbsps', unitShort: 'Tbsps' },
                            },
                            meta: ['white'],
                            name: 'white wine',
                            original: '2-3 tbsp white wine',
                            originalName: 'white wine',
                            unit: 'tbsp',
                          },
                          {
                            aisle: 'Pasta and Rice',
                            amount: 0.25,
                            consitency: 'solid',
                            id: 99025,
                            image: 'breadcrumbs.jpg',
                            measures: {
                              metric: { amount: 59.147, unitLong: 'milliliters', unitShort: 'ml' },
                              us: { amount: 0.25, unitLong: 'cups', unitShort: 'cups' },
                            },
                            meta: ['whole wheat', '(I used panko)'],
                            name: 'whole wheat bread crumbs',
                            original: '1/4 cup whole wheat bread crumbs (I used panko)',
                            originalName: 'whole wheat bread crumbs (I used panko)',
                            unit: 'cup',
                          },
                        ],
                        gaps: 'no',
                        glutenFree: false,
                        healthScore: 19,
                        id: 716429,
                        image: 'https://spoonacular.com/recipeImages/716429-556x370.jpg',
                        imageType: 'jpg',
                        instructions: '',
                        ketogenic: false,
                        license: 'CC BY-SA 3.0',
                        lowFodmap: false,
                        occasions: [],
                        pricePerServing: 163.15,
                        readyInMinutes: 45,
                        servings: 2,
                        sourceName: 'Full Belly Sisters',
                        sourceUrl:
                          'http://fullbellysisters.blogspot.com/2012/06/pasta-with-garlic-scallions-cauliflower.html',
                        spoonacularScore: 83,
                        spoonacularSourceUrl:
                          'https://spoonacular.com/pasta-with-garlic-scallions-cauliflower-breadcrumbs-716429',
                        summary:
                          'Pasta with Garlic, Scallions, Cauliflower & Breadcrumbs might be a good recipe to expand your main course repertoire. One portion of this dish contains approximately &lt;b&gt;19g of protein &lt;/b&gt;,  &lt;b&gt;20g of fat &lt;/b&gt;, and a total of  &lt;b&gt;584 calories &lt;/b&gt;. For  &lt;b&gt;$1.63 per serving &lt;/b&gt;, this recipe  &lt;b&gt;covers 23% &lt;/b&gt; of your daily requirements of vitamins and minerals. This recipe serves 2. It is brought to you by fullbellysisters.blogspot.com. 209 people were glad they tried this recipe. A mixture of scallions, salt and pepper, white wine, and a handful of other ingredients are all it takes to make this recipe so scrumptious. From preparation to the plate, this recipe takes approximately  &lt;b&gt;45 minutes &lt;/b&gt;. All things considered, we decided this recipe  &lt;b&gt;deserves a spoonacular score of 83% &lt;/b&gt;. This score is awesome. If you like this recipe, take a look at these similar recipes: &lt;a href="https://spoonacular.com/recipes/cauliflower-gratin-with-garlic-breadcrumbs-318375">Cauliflower Gratin with Garlic Breadcrumbs&lt;/a&gt;, &lt; href="https://spoonacular.com/recipes/pasta-with-cauliflower-sausage-breadcrumbs-30437">Pasta With Cauliflower, Sausage, & Breadcrumbs&lt;/a&gt;, and &lt;a href="https://spoonacular.com/recipes/pasta-with-roasted-cauliflower-parsley-and-breadcrumbs-30738">Pasta With Roasted Cauliflower, Parsley, And Breadcrumbs&lt;/a&gt;.',
                        sustainable: false,
                        title: 'Pasta with Garlic, Scallions, Cauliflower & Breadcrumbs',
                        vegan: false,
                        vegetarian: false,
                        veryHealthy: false,
                        veryPopular: false,
                        weightWatcherSmartPoints: 17,
                        whole30: false,
                        winePairing: {
                          pairedWines: ['chardonnay', 'gruener veltliner', 'sauvignon blanc'],
                          pairingText:
                            'Chardonnay, Gruener Veltliner, and Sauvignon Blanc are great choices for Pasta. Sauvignon Blanc and Gruner Veltliner both have herby notes that complement salads with enough acid to match tart vinaigrettes, while a Chardonnay can be a good pick for creamy salad dressings. The Buddha Kat Winery Chardonnay with a 4 out of 5 star rating seems like a good match. It costs about 25 dollars per bottle.',
                          productMatches: [
                            {
                              averageRating: 0.8,
                              description:
                                'We barrel ferment our Chardonnay and age it in a mix of Oak and Stainless. Giving this light bodied wine modest oak character, a delicate floral aroma, and a warming finish.',
                              id: 469199,
                              imageUrl: 'https://spoonacular.com/productImages/469199-312x231.jpg',
                              link: 'https://www.amazon.com/2015-Buddha-Kat-Winery-Chardonnay/dp/B00OSAVVM4?tag=spoonacular-20',
                              price: '$25.0',
                              ratingCount: 1,
                              score: 0.55,
                              title: 'Buddha Kat Winery Chardonnay',
                            },
                          ],
                        },
                      },
                    ],
                  },
                },
              },
              schema: resolver(
                v.pipe(
                  v.object({
                    recipes: v.pipe(
                      v.array(
                        v.object({
                          aggregateLikes: v.number(),
                          analyzedInstructions: v.optional(v.array(v.object({}))),
                          cheap: v.boolean(),
                          creditsText: v.pipe(v.string(), v.minCodePoints(1)),
                          cuisines: v.optional(v.array(v.string())),
                          dairyFree: v.boolean(),
                          diets: v.optional(v.array(v.string())),
                          dishTypes: v.optional(v.array(v.string())),
                          extendedIngredients: v.optional(
                            v.pipe(
                              v.array(
                                v.object({
                                  aisle: v.pipe(v.string(), v.minCodePoints(1)),
                                  amount: v.number(),
                                  consitency: v.pipe(v.string(), v.minCodePoints(1)),
                                  id: v.pipe(v.number(), v.integer()),
                                  image: v.pipe(v.string(), v.minCodePoints(1)),
                                  measures: v.optional(
                                    v.object({
                                      metric: v.object({
                                        amount: v.number(),
                                        unitLong: v.pipe(v.string(), v.minCodePoints(0)),
                                        unitShort: v.pipe(v.string(), v.minCodePoints(0)),
                                      }),
                                      us: v.object({
                                        amount: v.number(),
                                        unitLong: v.pipe(v.string(), v.minCodePoints(0)),
                                        unitShort: v.pipe(v.string(), v.minCodePoints(0)),
                                      }),
                                    }),
                                  ),
                                  meta: v.optional(v.array(v.string())),
                                  name: v.pipe(v.string(), v.minCodePoints(1)),
                                  original: v.pipe(v.string(), v.minCodePoints(1)),
                                  originalName: v.pipe(v.string(), v.minCodePoints(1)),
                                  unit: v.pipe(v.string(), v.minCodePoints(0)),
                                }),
                              ),
                              v.minLength(0),
                              v.check((input) => new Set(input).size === input.length),
                            ),
                          ),
                          gaps: v.pipe(v.string(), v.minCodePoints(1)),
                          glutenFree: v.boolean(),
                          healthScore: v.number(),
                          id: v.pipe(v.number(), v.integer()),
                          image: v.pipe(v.string(), v.minCodePoints(1)),
                          imageType: v.pipe(v.string(), v.minCodePoints(1)),
                          instructions: v.string(),
                          ketogenic: v.boolean(),
                          license: v.pipe(v.string(), v.minCodePoints(1)),
                          lowFodmap: v.boolean(),
                          occasions: v.optional(v.array(v.string())),
                          pricePerServing: v.number(),
                          readyInMinutes: v.pipe(v.number(), v.integer()),
                          servings: v.number(),
                          sourceName: v.pipe(v.string(), v.minCodePoints(1)),
                          sourceUrl: v.pipe(v.string(), v.minCodePoints(1)),
                          spoonacularScore: v.number(),
                          spoonacularSourceUrl: v.pipe(v.string(), v.minCodePoints(1)),
                          summary: v.pipe(v.string(), v.minCodePoints(1)),
                          sustainable: v.boolean(),
                          title: v.pipe(v.string(), v.minCodePoints(1)),
                          vegan: v.boolean(),
                          vegetarian: v.boolean(),
                          veryHealthy: v.boolean(),
                          veryPopular: v.boolean(),
                          weightWatcherSmartPoints: v.number(),
                          whole30: v.boolean(),
                          winePairing: v.optional(
                            v.object({
                              pairedWines: v.array(v.string()),
                              pairingText: v.pipe(v.string(), v.minCodePoints(1)),
                              productMatches: v.pipe(
                                v.array(
                                  v.object({
                                    averageRating: v.number(),
                                    description: v.pipe(v.string(), v.minCodePoints(1)),
                                    id: v.pipe(v.number(), v.integer()),
                                    imageUrl: v.pipe(v.string(), v.minCodePoints(1)),
                                    link: v.pipe(v.string(), v.minCodePoints(1)),
                                    price: v.pipe(v.string(), v.minCodePoints(1)),
                                    ratingCount: v.pipe(v.number(), v.integer()),
                                    score: v.number(),
                                    title: v.pipe(v.string(), v.minCodePoints(1)),
                                  }),
                                ),
                                v.minLength(0),
                                v.check((input) => new Set(input).size === input.length),
                              ),
                            }),
                          ),
                        }),
                      ),
                      v.minLength(0),
                      v.check((input) => new Set(input).size === input.length),
                    ),
                  }),
                  v.description(''),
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
      summary: 'Get Random Recipes',
      tags: ['recipes'],
    }),
    validator(
      'query',
      v.object({
        limitLicense: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
          v.metadata({ examples: [true] }),
        ),
        tags: v.optional(v.string()),
        number: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '10',
          ),
          v.metadata({ examples: [10], default: 10 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/recipes/visualizeEquipment',
    describeRoute({
      deprecated: false,
      description: 'Visualize the equipment used to make a recipe.',
      externalDocs: {
        description: 'Read entire docs',
        url: 'https://spoonacular.com/food-api/docs#Equipment-Widget',
      },
      operationId: 'visualizeEquipment',
      responses: {
        '200': {
          content: { 'text/html': { schema: resolver(v.string()) } },
          description: 'Success',
          headers: {},
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary: 'Equipment Widget',
      tags: ['recipes'],
    }),
    validator(
      'header',
      v.partial(
        v.object({
          'content-type': v.pipe(
            v.picklist([
              'application/x-www-form-urlencoded',
              'application/json',
              'multipart/form-data',
            ]),
            v.metadata({ examples: ['application/json'] }),
          ),
          accept: v.pipe(
            v.picklist(['application/json', 'text/html', 'media/*']),
            v.metadata({ examples: ['application/json'] }),
          ),
        }),
      ),
    ),
    validator('form', v.string()),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/recipes/visualizeIngredients',
    describeRoute({
      deprecated: false,
      description: 'Visualize ingredients of a recipe. You can play around with that endpoint!',
      externalDocs: {
        description: 'Read entire docs',
        url: 'https://spoonacular.com/food-api/docs#Ingredients-Widget',
      },
      operationId: 'visualizeIngredients',
      responses: {
        '200': {
          content: { 'text/html': { schema: resolver(v.string()) } },
          description: 'Success',
          headers: {},
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary: 'Ingredients Widget',
      tags: ['ingredients'],
    }),
    validator(
      'query',
      v.partial(
        v.object({ language: v.pipe(v.picklist(['en', 'de']), v.metadata({ examples: ['en'] })) }),
      ),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'content-type': v.pipe(
            v.picklist([
              'application/x-www-form-urlencoded',
              'application/json',
              'multipart/form-data',
            ]),
            v.metadata({ examples: ['application/json'] }),
          ),
          accept: v.pipe(
            v.picklist(['application/json', 'text/html', 'media/*']),
            v.metadata({ examples: ['application/json'] }),
          ),
        }),
      ),
    ),
    validator('form', v.string()),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/recipes/visualizeNutrition',
    describeRoute({
      deprecated: false,
      description: "Visualize a recipe's nutritional information as HTML including CSS.",
      externalDocs: {
        description: 'Read entire docs',
        url: 'https://spoonacular.com/food-api/docs#Recipe-Nutrition-Widget',
      },
      operationId: 'visualizeRecipeNutrition',
      responses: {
        '200': {
          content: { 'text/html': { schema: resolver(v.string()) } },
          description: 'Success',
          headers: {},
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary: 'Recipe Nutrition Widget',
      tags: ['recipes'],
    }),
    validator(
      'query',
      v.partial(
        v.object({ language: v.pipe(v.picklist(['en', 'de']), v.metadata({ examples: ['en'] })) }),
      ),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'content-type': v.pipe(
            v.picklist([
              'application/x-www-form-urlencoded',
              'application/json',
              'multipart/form-data',
            ]),
            v.metadata({ examples: ['application/json'] }),
          ),
          accept: v.pipe(
            v.picklist(['application/json', 'text/html', 'media/*']),
            v.metadata({ examples: ['application/json'] }),
          ),
        }),
      ),
    ),
    validator('form', v.string()),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/recipes/visualizePriceEstimator',
    describeRoute({
      deprecated: false,
      description: 'Visualize the price breakdown of a recipe.',
      externalDocs: {
        description: 'Read entire docs',
        url: 'https://spoonacular.com/food-api/docs#Price-Breakdown-Widget',
      },
      operationId: 'visualizePriceBreakdown',
      responses: {
        '200': {
          content: { 'text/html': { schema: resolver(v.string()) } },
          description: 'Success',
          headers: {},
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary: 'Price Breakdown Widget',
      tags: ['recipes'],
    }),
    validator(
      'query',
      v.partial(
        v.object({ language: v.pipe(v.picklist(['en', 'de']), v.metadata({ examples: ['en'] })) }),
      ),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'content-type': v.pipe(
            v.picklist([
              'application/x-www-form-urlencoded',
              'application/json',
              'multipart/form-data',
            ]),
            v.metadata({ examples: ['application/json'] }),
          ),
          accept: v.pipe(
            v.picklist(['application/json', 'text/html', 'media/*']),
            v.metadata({ examples: ['application/json'] }),
          ),
        }),
      ),
    ),
    validator('form', v.string()),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/recipes/visualizeRecipe',
    describeRoute({
      deprecated: false,
      description: 'Generate a recipe card for a recipe.',
      externalDocs: {
        description: 'Read entire docs',
        url: 'https://spoonacular.com/food-api/docs#Create-Recipe-Card',
      },
      operationId: 'createRecipeCard',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: { url: 'https://spoonacular.com/url-to-generated-recipe-card.jpg' },
                },
              },
              schema: resolver(
                v.pipe(
                  v.object({ url: v.pipe(v.string(), v.minCodePoints(1)) }),
                  v.description(''),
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
      summary: 'Create Recipe Card',
      tags: ['recipes'],
    }),
    validator(
      'header',
      v.partial(
        v.object({
          'content-type': v.pipe(
            v.picklist([
              'application/x-www-form-urlencoded',
              'application/json',
              'multipart/form-data',
            ]),
            v.metadata({ examples: ['application/json'] }),
          ),
        }),
      ),
    ),
    validator('form', v.string()),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/recipes/visualizeTaste',
    describeRoute({
      deprecated: false,
      description:
        "Visualize a recipe's taste information as HTML including CSS. You can play around with that endpoint!",
      externalDocs: {
        description: 'Read entire docs',
        url: 'https://spoonacular.com/food-api/docs#Recipe-Taste-Widget',
      },
      operationId: 'visualizeRecipeTaste',
      responses: {
        '200': {
          content: { 'text/html': { schema: resolver(v.string()) } },
          description: 'Success',
          headers: {},
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary: 'Recipe Taste Widget',
      tags: ['recipes'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          language: v.pipe(v.picklist(['en', 'de']), v.metadata({ examples: ['en'] })),
          normalize: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          rgb: v.pipe(v.string(), v.metadata({ examples: ['75,192,192'] })),
        }),
      ),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'content-type': v.pipe(
            v.picklist([
              'application/x-www-form-urlencoded',
              'application/json',
              'multipart/form-data',
            ]),
            v.metadata({ examples: ['application/json'] }),
          ),
          accept: v.pipe(
            v.picklist(['application/json', 'text/html', 'media/*']),
            v.metadata({ examples: ['application/json'] }),
          ),
        }),
      ),
    ),
    validator('form', v.string()),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/recipes/:id/analyzedInstructions',
    describeRoute({
      deprecated: false,
      description:
        "Get an analyzed breakdown of a recipe's instructions. Each step is enriched with the ingredients and equipment required.",
      externalDocs: {
        description: 'Read entire docs',
        url: 'https://spoonacular.com/food-api/docs#Get-Analyzed-Recipe-Instructions',
      },
      operationId: 'getAnalyzedRecipeInstructions',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: {
                    equipment: [{ id: 404645, name: 'frying pan' }],
                    ingredients: [
                      { id: 2027, name: 'oregano' },
                      { id: 11215, name: 'garlic' },
                      { id: 11282, name: 'onion' },
                      { id: 2047, name: 'salt' },
                    ],
                    parsedInstructions: [
                      {
                        name: '',
                        steps: [
                          {
                            equipment: [
                              {
                                id: 404645,
                                image: 'pan.png',
                                localizedName: 'frying pan',
                                name: 'frying pan',
                              },
                            ],
                            ingredients: [
                              {
                                id: 11215,
                                image: 'garlic.png',
                                localizedName: 'garlic',
                                name: 'garlic',
                              },
                              {
                                id: 11282,
                                image: 'brown-onion.png',
                                localizedName: 'onion',
                                name: 'onion',
                              },
                            ],
                            number: 1,
                            step: 'Put the garlic in a pan and then add the onion.',
                          },
                          {
                            equipment: [],
                            ingredients: [
                              {
                                id: 2027,
                                image: 'oregano.jpg',
                                localizedName: 'oregano',
                                name: 'oregano',
                              },
                              { id: 2047, image: 'salt.jpg', localizedName: 'salt', name: 'salt' },
                            ],
                            number: 2,
                            step: 'Add some salt and oregano.',
                          },
                        ],
                      },
                    ],
                  },
                },
              },
              schema: resolver(
                v.pipe(
                  v.object({
                    equipment: v.pipe(
                      v.array(
                        v.object({
                          id: v.pipe(v.number(), v.integer()),
                          name: v.pipe(v.string(), v.minCodePoints(1)),
                        }),
                      ),
                      v.minLength(0),
                      v.check((input) => new Set(input).size === input.length),
                    ),
                    ingredients: v.pipe(
                      v.array(
                        v.object({
                          id: v.pipe(v.number(), v.integer()),
                          name: v.pipe(v.string(), v.minCodePoints(1)),
                        }),
                      ),
                      v.minLength(0),
                      v.check((input) => new Set(input).size === input.length),
                    ),
                    parsedInstructions: v.pipe(
                      v.array(
                        v.object({
                          name: v.string(),
                          steps: v.optional(
                            v.pipe(
                              v.array(
                                v.object({
                                  equipment: v.optional(
                                    v.pipe(
                                      v.array(
                                        v.object({
                                          id: v.pipe(v.number(), v.integer()),
                                          image: v.pipe(v.string(), v.minCodePoints(1)),
                                          localizedName: v.pipe(v.string(), v.minCodePoints(1)),
                                          name: v.pipe(v.string(), v.minCodePoints(1)),
                                        }),
                                      ),
                                      v.minLength(0),
                                      v.check((input) => new Set(input).size === input.length),
                                    ),
                                  ),
                                  ingredients: v.optional(
                                    v.pipe(
                                      v.array(
                                        v.object({
                                          id: v.pipe(v.number(), v.integer()),
                                          image: v.pipe(v.string(), v.minCodePoints(1)),
                                          localizedName: v.pipe(v.string(), v.minCodePoints(1)),
                                          name: v.pipe(v.string(), v.minCodePoints(1)),
                                        }),
                                      ),
                                      v.minLength(0),
                                      v.check((input) => new Set(input).size === input.length),
                                    ),
                                  ),
                                  number: v.number(),
                                  step: v.pipe(v.string(), v.minCodePoints(1)),
                                }),
                              ),
                              v.minLength(0),
                              v.check((input) => new Set(input).size === input.length),
                            ),
                          ),
                        }),
                      ),
                      v.minLength(0),
                      v.check((input) => new Set(input).size === input.length),
                    ),
                  }),
                  v.description(''),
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
      summary: 'Get Analyzed Recipe Instructions',
      tags: ['recipes'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [324694] }),
        ),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          stepBreakdown: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: [true] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/recipes/:id/card',
    describeRoute({
      deprecated: false,
      description: 'Generate a recipe card for a recipe.',
      externalDocs: {
        description: 'Read entire docs',
        url: 'https://spoonacular.com/food-api/docs#Create-Recipe-Card',
      },
      operationId: 'createRecipeCardGet',
      responses: {
        '200': {
          content: { 'application/json': { examples: {}, schema: resolver(v.object({})) } },
          description: 'Success',
          headers: {},
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary: 'Create Recipe Card',
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [4632] }),
        ),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          mask: v.pipe(v.string(), v.metadata({ examples: ['ellipseMask'] })),
          backgroundImage: v.pipe(v.string(), v.metadata({ examples: ['background1'] })),
          backgroundColor: v.pipe(v.string(), v.metadata({ examples: ['ffffff'] })),
          fontColor: v.pipe(v.string(), v.metadata({ examples: ['333333'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/recipes/:id/equipmentWidget',
    describeRoute({
      deprecated: false,
      description: "Visualize a recipe's equipment list.",
      externalDocs: {
        description: 'Read entire docs',
        url: 'https://spoonacular.com/food-api/docs#Equipment-by-ID-Widget',
      },
      operationId: 'visualizeRecipeEquipmentByID',
      responses: {
        '200': {
          content: { 'text/html': { examples: {}, schema: resolver(v.string()) } },
          description: 'Success',
          headers: {},
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary: 'Equipment by ID Widget',
      tags: ['recipes'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [44860] }),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        defaultCss: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
          v.metadata({ examples: [false] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/recipes/:id/equipmentWidget.json',
    describeRoute({
      deprecated: false,
      description: "Get a recipe's equipment list.",
      externalDocs: {
        description: 'Read entire docs',
        url: 'https://spoonacular.com/food-api/docs#Equipment-by-ID',
      },
      operationId: 'getRecipeEquipmentByID',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: {
                    equipment: [
                      { image: 'pie-pan.png', name: 'pie form' },
                      { image: 'bowl.jpg', name: 'bowl' },
                      { image: 'oven.jpg', name: 'oven' },
                      { image: 'pan.png', name: 'frying pan' },
                    ],
                  },
                },
              },
              schema: resolver(
                v.pipe(
                  v.object({
                    equipment: v.pipe(
                      v.array(
                        v.object({
                          image: v.pipe(v.string(), v.minCodePoints(1)),
                          name: v.pipe(v.string(), v.minCodePoints(1)),
                        }),
                      ),
                      v.minLength(0),
                      v.check((input) => new Set(input).size === input.length),
                    ),
                  }),
                  v.description(''),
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
      summary: 'Equipment by ID',
      tags: ['recipes'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [1003464] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/recipes/:id/equipmentWidget.png',
    describeRoute({
      deprecated: false,
      description: "Visualize a recipe's equipment list as an image.",
      externalDocs: {
        description: 'Read entire docs',
        url: 'https://spoonacular.com/food-api/docs#Equipment-by-ID-Image',
      },
      operationId: 'equipmentByIDImage',
      responses: {
        '200': {
          content: { 'image/png': { schema: resolver(v.object({})) } },
          description: 'Success',
          headers: {},
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary: 'Equipment by ID Image',
      tags: ['recipes'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [44860] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/recipes/:id/information',
    describeRoute({
      deprecated: false,
      description:
        'Use a recipe id to get full information about a recipe, such as ingredients, nutrition, diet and allergen information, etc.',
      externalDocs: {
        description: 'Read entire docs',
        url: 'https://spoonacular.com/food-api/docs#Get-Recipe-Information',
      },
      operationId: 'getRecipeInformation',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: {
                    aggregateLikes: 209,
                    analyzedInstructions: [],
                    cheap: false,
                    creditsText: 'Full Belly Sisters',
                    cuisines: [],
                    dairyFree: false,
                    diets: [],
                    dishTypes: ['lunch', 'main course', 'main dish', 'dinner'],
                    extendedIngredients: [
                      {
                        aisle: 'Milk, Eggs, Other Dairy',
                        amount: 1,
                        consitency: 'solid',
                        id: 1001,
                        image: 'butter-sliced.jpg',
                        measures: {
                          metric: { amount: 1, unitLong: 'Tbsp', unitShort: 'Tbsp' },
                          us: { amount: 1, unitLong: 'Tbsp', unitShort: 'Tbsp' },
                        },
                        meta: [],
                        name: 'butter',
                        original: '1 tbsp butter',
                        originalName: 'butter',
                        unit: 'tbsp',
                      },
                      {
                        aisle: 'Produce',
                        amount: 2,
                        consitency: 'solid',
                        id: 10011135,
                        image: 'cauliflower.jpg',
                        measures: {
                          metric: { amount: 473.176, unitLong: 'milliliters', unitShort: 'ml' },
                          us: { amount: 2, unitLong: 'cups', unitShort: 'cups' },
                        },
                        meta: ['frozen', 'thawed', 'cut into bite-sized pieces'],
                        name: 'cauliflower florets',
                        original:
                          'about 2 cups frozen cauliflower florets, thawed, cut into bite-sized pieces',
                        originalName:
                          'about frozen cauliflower florets, thawed, cut into bite-sized pieces',
                        unit: 'cups',
                      },
                      {
                        aisle: 'Cheese',
                        amount: 2,
                        consitency: 'solid',
                        id: 1041009,
                        image: 'cheddar-cheese.png',
                        measures: {
                          metric: { amount: 2, unitLong: 'Tbsps', unitShort: 'Tbsps' },
                          us: { amount: 2, unitLong: 'Tbsps', unitShort: 'Tbsps' },
                        },
                        meta: ['grated', '(I used romano)'],
                        name: 'cheese',
                        original: '2 tbsp grated cheese (I used romano)',
                        originalName: 'grated cheese (I used romano)',
                        unit: 'tbsp',
                      },
                      {
                        aisle: 'Oil, Vinegar, Salad Dressing',
                        amount: 1,
                        consitency: 'liquid',
                        id: 1034053,
                        image: 'olive-oil.jpg',
                        measures: {
                          metric: { amount: 1, unitLong: 'Tbsp', unitShort: 'Tbsp' },
                          us: { amount: 1, unitLong: 'Tbsp', unitShort: 'Tbsp' },
                        },
                        meta: [],
                        name: 'extra virgin olive oil',
                        original: '1-2 tbsp extra virgin olive oil',
                        originalName: 'extra virgin olive oil',
                        unit: 'tbsp',
                      },
                      {
                        aisle: 'Produce',
                        amount: 5,
                        consitency: 'solid',
                        id: 11215,
                        image: 'garlic.jpg',
                        measures: {
                          metric: { amount: 5, unitLong: 'cloves', unitShort: 'cloves' },
                          us: { amount: 5, unitLong: 'cloves', unitShort: 'cloves' },
                        },
                        meta: [],
                        name: 'garlic',
                        original: '5-6 cloves garlic',
                        originalName: 'garlic',
                        unit: 'cloves',
                      },
                      {
                        aisle: 'Pasta and Rice',
                        amount: 6,
                        consitency: 'solid',
                        id: 20420,
                        image: 'fusilli.jpg',
                        measures: {
                          metric: { amount: 170.097, unitLong: 'grams', unitShort: 'g' },
                          us: { amount: 6, unitLong: 'ounces', unitShort: 'oz' },
                        },
                        meta: ['(I used linguine)'],
                        name: 'pasta',
                        original: '6-8 ounces pasta (I used linguine)',
                        originalName: 'pasta (I used linguine)',
                        unit: 'ounces',
                      },
                      {
                        aisle: 'Spices and Seasonings',
                        amount: 2,
                        consitency: 'solid',
                        id: 1032009,
                        image: 'red-pepper-flakes.jpg',
                        measures: {
                          metric: { amount: 2, unitLong: 'pinches', unitShort: 'pinches' },
                          us: { amount: 2, unitLong: 'pinches', unitShort: 'pinches' },
                        },
                        meta: ['red'],
                        name: 'red pepper flakes',
                        original: 'couple of pinches red pepper flakes, optional',
                        originalName: 'couple of red pepper flakes, optional',
                        unit: 'pinches',
                      },
                      {
                        aisle: 'Spices and Seasonings',
                        amount: 2,
                        consitency: 'solid',
                        id: 1102047,
                        image: 'salt-and-pepper.jpg',
                        measures: {
                          metric: { amount: 2, unitLong: 'servings', unitShort: 'servings' },
                          us: { amount: 2, unitLong: 'servings', unitShort: 'servings' },
                        },
                        meta: ['to taste'],
                        name: 'salt and pepper',
                        original: 'salt and pepper, to taste',
                        originalName: 'salt and pepper, to taste',
                        unit: 'servings',
                      },
                      {
                        aisle: 'Produce',
                        amount: 3,
                        consitency: 'solid',
                        id: 11291,
                        image: 'spring-onions.jpg',
                        measures: {
                          metric: { amount: 3, unitLong: '', unitShort: '' },
                          us: { amount: 3, unitLong: '', unitShort: '' },
                        },
                        meta: ['white', 'green', 'separated', 'chopped'],
                        name: 'scallions',
                        original: '3 scallions, chopped, white and green parts separated',
                        originalName: 'scallions, chopped, white and green parts separated',
                        unit: '',
                      },
                      {
                        aisle: 'Alcoholic Beverages',
                        amount: 2,
                        consitency: 'liquid',
                        id: 14106,
                        image: 'white-wine.jpg',
                        measures: {
                          metric: { amount: 2, unitLong: 'Tbsps', unitShort: 'Tbsps' },
                          us: { amount: 2, unitLong: 'Tbsps', unitShort: 'Tbsps' },
                        },
                        meta: ['white'],
                        name: 'white wine',
                        original: '2-3 tbsp white wine',
                        originalName: 'white wine',
                        unit: 'tbsp',
                      },
                      {
                        aisle: 'Pasta and Rice',
                        amount: 0.25,
                        consitency: 'solid',
                        id: 99025,
                        image: 'breadcrumbs.jpg',
                        measures: {
                          metric: { amount: 59.147, unitLong: 'milliliters', unitShort: 'ml' },
                          us: { amount: 0.25, unitLong: 'cups', unitShort: 'cups' },
                        },
                        meta: ['whole wheat', '(I used panko)'],
                        name: 'whole wheat bread crumbs',
                        original: '1/4 cup whole wheat bread crumbs (I used panko)',
                        originalName: 'whole wheat bread crumbs (I used panko)',
                        unit: 'cup',
                      },
                    ],
                    gaps: 'no',
                    glutenFree: false,
                    healthScore: 19,
                    id: 716429,
                    image: 'https://spoonacular.com/recipeImages/716429-556x370.jpg',
                    imageType: 'jpg',
                    instructions: '',
                    ketogenic: false,
                    license: 'CC BY-SA 3.0',
                    lowFodmap: false,
                    occasions: [],
                    pricePerServing: 163.15,
                    readyInMinutes: 45,
                    servings: 2,
                    sourceName: 'Full Belly Sisters',
                    sourceUrl:
                      'http://fullbellysisters.blogspot.com/2012/06/pasta-with-garlic-scallions-cauliflower.html',
                    spoonacularScore: 83,
                    spoonacularSourceUrl:
                      'https://spoonacular.com/pasta-with-garlic-scallions-cauliflower-breadcrumbs-716429',
                    summary:
                      'Pasta with Garlic, Scallions, Cauliflower & Breadcrumbs might be a good recipe to expand your main course repertoire. One portion of this dish contains approximately &lt;b&gt;19g of protein &lt;/b&gt;,  &lt;b&gt;20g of fat &lt;/b&gt;, and a total of  &lt;b&gt;584 calories &lt;/b&gt;. For  &lt;b&gt;$1.63 per serving &lt;/b&gt;, this recipe  &lt;b&gt;covers 23% &lt;/b&gt; of your daily requirements of vitamins and minerals. This recipe serves 2. It is brought to you by fullbellysisters.blogspot.com. 209 people were glad they tried this recipe. A mixture of scallions, salt and pepper, white wine, and a handful of other ingredients are all it takes to make this recipe so scrumptious. From preparation to the plate, this recipe takes approximately  &lt;b&gt;45 minutes &lt;/b&gt;. All things considered, we decided this recipe  &lt;b&gt;deserves a spoonacular score of 83% &lt;/b&gt;. This score is awesome. If you like this recipe, take a look at these similar recipes: &lt;a href="https://spoonacular.com/recipes/cauliflower-gratin-with-garlic-breadcrumbs-318375">Cauliflower Gratin with Garlic Breadcrumbs&lt;/a&gt;, &lt; href="https://spoonacular.com/recipes/pasta-with-cauliflower-sausage-breadcrumbs-30437">Pasta With Cauliflower, Sausage, & Breadcrumbs&lt;/a&gt;, and &lt;a href="https://spoonacular.com/recipes/pasta-with-roasted-cauliflower-parsley-and-breadcrumbs-30738">Pasta With Roasted Cauliflower, Parsley, And Breadcrumbs&lt;/a&gt;.',
                    sustainable: false,
                    title: 'Pasta with Garlic, Scallions, Cauliflower & Breadcrumbs',
                    vegan: false,
                    vegetarian: false,
                    veryHealthy: false,
                    veryPopular: false,
                    weightWatcherSmartPoints: 17,
                    whole30: false,
                    winePairing: {
                      pairedWines: ['chardonnay', 'gruener veltliner', 'sauvignon blanc'],
                      pairingText:
                        'Chardonnay, Gruener Veltliner, and Sauvignon Blanc are great choices for Pasta. Sauvignon Blanc and Gruner Veltliner both have herby notes that complement salads with enough acid to match tart vinaigrettes, while a Chardonnay can be a good pick for creamy salad dressings. The Buddha Kat Winery Chardonnay with a 4 out of 5 star rating seems like a good match. It costs about 25 dollars per bottle.',
                      productMatches: [
                        {
                          averageRating: 0.8,
                          description:
                            'We barrel ferment our Chardonnay and age it in a mix of Oak and Stainless. Giving this light bodied wine modest oak character, a delicate floral aroma, and a warming finish.',
                          id: 469199,
                          imageUrl: 'https://spoonacular.com/productImages/469199-312x231.jpg',
                          link: 'https://www.amazon.com/2015-Buddha-Kat-Winery-Chardonnay/dp/B00OSAVVM4?tag=spoonacular-20',
                          price: '$25.0',
                          ratingCount: 1,
                          score: 0.55,
                          title: 'Buddha Kat Winery Chardonnay',
                        },
                      ],
                    },
                  },
                },
              },
              schema: resolver(
                v.pipe(
                  v.object({
                    aggregateLikes: v.pipe(v.number(), v.integer()),
                    analyzedInstructions: v.array(v.object({})),
                    cheap: v.boolean(),
                    creditsText: v.pipe(v.string(), v.minCodePoints(1)),
                    cuisines: v.array(v.string()),
                    dairyFree: v.boolean(),
                    diets: v.array(v.string()),
                    dishTypes: v.array(v.string()),
                    extendedIngredients: v.pipe(
                      v.array(
                        v.object({
                          aisle: v.pipe(v.string(), v.minCodePoints(1)),
                          amount: v.number(),
                          consitency: v.pipe(v.string(), v.minCodePoints(1)),
                          id: v.pipe(v.number(), v.integer()),
                          image: v.pipe(v.string(), v.minCodePoints(1)),
                          measures: v.optional(
                            v.object({
                              metric: v.object({
                                amount: v.number(),
                                unitLong: v.pipe(v.string(), v.minCodePoints(0)),
                                unitShort: v.pipe(v.string(), v.minCodePoints(0)),
                              }),
                              us: v.object({
                                amount: v.number(),
                                unitLong: v.pipe(v.string(), v.minCodePoints(0)),
                                unitShort: v.pipe(v.string(), v.minCodePoints(0)),
                              }),
                            }),
                          ),
                          meta: v.optional(v.array(v.string())),
                          name: v.pipe(v.string(), v.minCodePoints(1)),
                          original: v.pipe(v.string(), v.minCodePoints(1)),
                          originalName: v.pipe(v.string(), v.minCodePoints(1)),
                          unit: v.pipe(v.string(), v.minCodePoints(0)),
                        }),
                      ),
                      v.minLength(0),
                      v.check((input) => new Set(input).size === input.length),
                    ),
                    gaps: v.pipe(v.string(), v.minCodePoints(1)),
                    glutenFree: v.boolean(),
                    healthScore: v.number(),
                    id: v.pipe(v.number(), v.integer()),
                    image: v.pipe(v.string(), v.minCodePoints(1)),
                    imageType: v.pipe(v.string(), v.minCodePoints(1)),
                    instructions: v.string(),
                    ketogenic: v.boolean(),
                    license: v.pipe(v.string(), v.minCodePoints(1)),
                    lowFodmap: v.boolean(),
                    occasions: v.array(v.string()),
                    pricePerServing: v.number(),
                    readyInMinutes: v.pipe(v.number(), v.integer()),
                    servings: v.number(),
                    sourceName: v.pipe(v.string(), v.minCodePoints(1)),
                    sourceUrl: v.pipe(v.string(), v.minCodePoints(1)),
                    spoonacularScore: v.number(),
                    spoonacularSourceUrl: v.pipe(v.string(), v.minCodePoints(1)),
                    summary: v.pipe(v.string(), v.minCodePoints(1)),
                    sustainable: v.boolean(),
                    title: v.pipe(v.string(), v.minCodePoints(1)),
                    vegan: v.boolean(),
                    vegetarian: v.boolean(),
                    veryHealthy: v.boolean(),
                    veryPopular: v.boolean(),
                    weightWatcherSmartPoints: v.number(),
                    whole30: v.boolean(),
                    winePairing: v.object({
                      pairedWines: v.array(v.string()),
                      pairingText: v.pipe(v.string(), v.minCodePoints(1)),
                      productMatches: v.pipe(
                        v.array(
                          v.object({
                            averageRating: v.number(),
                            description: v.pipe(v.string(), v.minCodePoints(1)),
                            id: v.pipe(v.number(), v.integer()),
                            imageUrl: v.pipe(v.string(), v.minCodePoints(1)),
                            link: v.pipe(v.string(), v.minCodePoints(1)),
                            price: v.pipe(v.string(), v.minCodePoints(1)),
                            ratingCount: v.pipe(v.number(), v.integer()),
                            score: v.number(),
                            title: v.pipe(v.string(), v.minCodePoints(1)),
                          }),
                        ),
                        v.minLength(0),
                        v.check((input) => new Set(input).size === input.length),
                      ),
                    }),
                  }),
                  v.description(''),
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
      summary: 'Get Recipe Information',
      tags: ['recipes'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [716429] }),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        includeNutrition: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/recipes/:id/ingredientWidget',
    describeRoute({
      deprecated: false,
      description: "Visualize a recipe's ingredient list.",
      externalDocs: {
        description: 'Read entire docs',
        url: 'https://spoonacular.com/food-api/docs#Ingredients-by-ID-Widget',
      },
      operationId: 'visualizeRecipeIngredientsByID',
      responses: {
        '200': {
          content: { 'text/html': { schema: resolver(v.string()) } },
          description: 'Success',
          headers: {},
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary: 'Ingredients by ID Widget',
      tags: ['recipes'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [1082038] }),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        defaultCss: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
          v.metadata({ examples: [false] }),
        ),
        measure: v.optional(
          v.pipe(v.picklist(['us', 'metric']), v.metadata({ examples: ['metric'] })),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/recipes/:id/ingredientWidget.json',
    describeRoute({
      deprecated: false,
      description: "Get a recipe's ingredient list.",
      externalDocs: {
        description: 'Read entire docs',
        url: 'https://spoonacular.com/food-api/docs#Ingredients-by-ID',
      },
      operationId: 'getRecipeIngredientsByID',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: {
                    ingredients: [
                      {
                        amount: {
                          metric: { unit: 'g', value: 222 },
                          us: { unit: 'cups', value: 1.5 },
                        },
                        image: 'blueberries.jpg',
                        name: 'blueberries',
                      },
                      {
                        amount: { metric: { unit: '', value: 1 }, us: { unit: '', value: 1 } },
                        image: 'egg-white.jpg',
                        name: 'egg white',
                      },
                      {
                        amount: {
                          metric: { unit: 'Tbsps', value: 2 },
                          us: { unit: 'Tbsps', value: 2 },
                        },
                        image: 'flour.png',
                        name: 'flour',
                      },
                      {
                        amount: {
                          metric: { unit: 'g', value: 150 },
                          us: { unit: 'cup', value: 0.75 },
                        },
                        image: 'sugar-in-bowl.png',
                        name: 'granulated sugar',
                      },
                      {
                        amount: {
                          metric: { unit: 'tsp', value: 1 },
                          us: { unit: 'tsp', value: 1 },
                        },
                        image: 'lemon-juice.jpg',
                        name: 'fresh lemon juice',
                      },
                      {
                        amount: {
                          metric: { unit: 'pinch', value: 1 },
                          us: { unit: 'pinch', value: 1 },
                        },
                        image: 'ground-nutmeg.jpg',
                        name: 'nutmeg',
                      },
                      {
                        amount: { metric: { unit: '', value: 2 }, us: { unit: '', value: 2 } },
                        image: 'pie-crust.jpg',
                        name: 'pie dough round',
                      },
                      {
                        amount: {
                          metric: { unit: 'Tbsps', value: 2 },
                          us: { unit: 'Tbsps', value: 2 },
                        },
                        image: 'tapioca-pearls.png',
                        name: 'quick cooking tapioca',
                      },
                      {
                        amount: {
                          metric: { unit: 'g', value: 305 },
                          us: { unit: 'cups', value: 2.5 },
                        },
                        image: 'rhubarb.jpg',
                        name: 'trimmed rhubarb',
                      },
                      {
                        amount: {
                          metric: { unit: 'tsps', value: 0.333 },
                          us: { unit: 'tsps', value: 0.333 },
                        },
                        image: 'salt.jpg',
                        name: 'salt',
                      },
                      {
                        amount: {
                          metric: { unit: 'Tbsps', value: 0.5 },
                          us: { unit: 'Tbsps', value: 0.5 },
                        },
                        image: 'butter-sliced.jpg',
                        name: 'unsalted butter',
                      },
                    ],
                  },
                },
              },
              schema: resolver(
                v.pipe(
                  v.object({
                    ingredients: v.pipe(
                      v.array(
                        v.object({
                          amount: v.optional(
                            v.object({
                              metric: v.object({
                                unit: v.pipe(v.string(), v.minCodePoints(0)),
                                value: v.number(),
                              }),
                              us: v.object({
                                unit: v.pipe(v.string(), v.minCodePoints(0)),
                                value: v.number(),
                              }),
                            }),
                          ),
                          image: v.pipe(v.string(), v.minCodePoints(1)),
                          name: v.pipe(v.string(), v.minCodePoints(1)),
                        }),
                      ),
                      v.minLength(0),
                      v.check((input) => new Set(input).size === input.length),
                    ),
                  }),
                  v.description(''),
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
      summary: 'Ingredients by ID',
      tags: ['recipes'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [1003464] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/recipes/:id/ingredientWidget.png',
    describeRoute({
      deprecated: false,
      description: "Visualize a recipe's ingredient list.",
      externalDocs: {
        description: 'Read entire docs',
        url: 'https://spoonacular.com/food-api/docs#Ingredients-by-ID-Image',
      },
      operationId: 'ingredientsByIDImage',
      responses: {
        '200': {
          content: { 'image/png': { schema: resolver(v.object({})) } },
          description: 'Success',
          headers: {},
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary: 'Ingredients by ID Image',
      tags: ['ingredients', 'recipes'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [1082038] }),
        ),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          measure: v.pipe(v.picklist(['us', 'metric']), v.metadata({ examples: ['metric'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/recipes/:id/nutritionLabel',
    describeRoute({
      deprecated: false,
      description: "Get a recipe's nutrition label as an HTML widget.",
      externalDocs: {
        description: 'Read entire docs',
        url: 'https://spoonacular.com/food-api/docs#Recipe-Nutrition-Label-Widget',
      },
      operationId: 'recipeNutritionLabelWidget',
      responses: {
        '200': {
          content: { 'text/html': { schema: resolver(v.string()) } },
          description: 'Success',
          headers: {},
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary: 'Recipe Nutrition Label Widget',
      tags: ['recipes'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [641166] }),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        defaultCss: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
          v.metadata({ examples: [false] }),
        ),
        showOptionalNutrients: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: [false] }),
          ),
        ),
        showZeroValues: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: [false] }),
          ),
        ),
        showIngredients: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: [false] }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/recipes/:id/nutritionLabel.png',
    describeRoute({
      deprecated: false,
      description: "Get a recipe's nutrition label as an image.",
      externalDocs: {
        description: 'Read entire docs',
        url: 'https://spoonacular.com/food-api/docs#Recipe-Nutrition-Label-Image',
      },
      operationId: 'recipeNutritionLabelImage',
      responses: {
        '200': {
          content: { 'image/png': { schema: resolver(v.object({})) } },
          description: 'Success',
          headers: {},
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary: 'Recipe Nutrition Label Image',
      tags: ['recipes'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [641166] }),
        ),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          showOptionalNutrients: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: [false] }),
          ),
          showZeroValues: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: [false] }),
          ),
          showIngredients: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: [false] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/recipes/:id/nutritionWidget',
    describeRoute({
      deprecated: false,
      description: "Visualize a recipe's nutritional information as HTML including CSS.",
      externalDocs: {
        description: 'Read entire docs',
        url: 'https://spoonacular.com/food-api/docs#Recipe-Nutrition-by-ID-Widget',
      },
      operationId: 'visualizeRecipeNutritionByID',
      responses: {
        '200': {
          content: { 'text/html': { schema: resolver(v.string()) } },
          description: 'Success',
          headers: {},
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary: 'Recipe Nutrition by ID Widget',
      tags: ['recipes'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [1082038] }),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        defaultCss: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
          v.metadata({ examples: [false] }),
        ),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          accept: v.pipe(
            v.picklist(['application/json', 'text/html', 'media/*']),
            v.metadata({ examples: ['application/json'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/recipes/:id/nutritionWidget.json',
    describeRoute({
      deprecated: false,
      description: "Get a recipe's nutrition data.",
      externalDocs: {
        description: 'Read entire docs',
        url: 'https://spoonacular.com/food-api/docs#Nutrition-by-ID',
      },
      operationId: 'getRecipeNutritionWidgetByID',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: {
                    bad: [
                      {
                        amount: '316',
                        indented: false,
                        name: 'Calories',
                        percentOfDailyNeeds: 15.84,
                      },
                      { amount: '12g', indented: false, name: 'Fat', percentOfDailyNeeds: 18.51 },
                      {
                        amount: '3g',
                        indented: true,
                        name: 'Saturated Fat',
                        percentOfDailyNeeds: 24.88,
                      },
                      {
                        amount: '49g',
                        indented: false,
                        name: 'Carbohydrates',
                        percentOfDailyNeeds: 16.44,
                      },
                      { amount: '21g', indented: true, name: 'Sugar', percentOfDailyNeeds: 24.42 },
                      {
                        amount: '1mg',
                        indented: false,
                        name: 'Cholesterol',
                        percentOfDailyNeeds: 0.63,
                      },
                      {
                        amount: '279mg',
                        indented: false,
                        name: 'Sodium',
                        percentOfDailyNeeds: 12.13,
                      },
                    ],
                    calories: '316',
                    carbs: '49g',
                    fat: '12g',
                    good: [
                      { amount: '3g', indented: false, name: 'Protein', percentOfDailyNeeds: 7.57 },
                      {
                        amount: '19µg',
                        indented: false,
                        name: 'Vitamin K',
                        percentOfDailyNeeds: 18.76,
                      },
                      {
                        amount: '0.37mg',
                        indented: false,
                        name: 'Manganese',
                        percentOfDailyNeeds: 18.69,
                      },
                      {
                        amount: '0.15mg',
                        indented: false,
                        name: 'Vitamin B1',
                        percentOfDailyNeeds: 10.02,
                      },
                      { amount: '2g', indented: false, name: 'Fiber', percentOfDailyNeeds: 9.97 },
                      {
                        amount: '37µg',
                        indented: false,
                        name: 'Folate',
                        percentOfDailyNeeds: 9.48,
                      },
                      { amount: '1mg', indented: false, name: 'Iron', percentOfDailyNeeds: 7.62 },
                      {
                        amount: '1mg',
                        indented: false,
                        name: 'Vitamin B3',
                        percentOfDailyNeeds: 7.48,
                      },
                      {
                        amount: '0.12mg',
                        indented: false,
                        name: 'Vitamin B2',
                        percentOfDailyNeeds: 7.34,
                      },
                      {
                        amount: '5mg',
                        indented: false,
                        name: 'Vitamin C',
                        percentOfDailyNeeds: 7.26,
                      },
                      {
                        amount: '4µg',
                        indented: false,
                        name: 'Selenium',
                        percentOfDailyNeeds: 6.26,
                      },
                      {
                        amount: '182mg',
                        indented: false,
                        name: 'Potassium',
                        percentOfDailyNeeds: 5.21,
                      },
                      {
                        amount: '43mg',
                        indented: false,
                        name: 'Calcium',
                        percentOfDailyNeeds: 4.38,
                      },
                      {
                        amount: '42mg',
                        indented: false,
                        name: 'Phosphorus',
                        percentOfDailyNeeds: 4.24,
                      },
                      {
                        amount: '13mg',
                        indented: false,
                        name: 'Magnesium',
                        percentOfDailyNeeds: 3.43,
                      },
                      {
                        amount: '0.48mg',
                        indented: false,
                        name: 'Vitamin E',
                        percentOfDailyNeeds: 3.19,
                      },
                      {
                        amount: '0.06mg',
                        indented: false,
                        name: 'Copper',
                        percentOfDailyNeeds: 3.11,
                      },
                      {
                        amount: '0.26mg',
                        indented: false,
                        name: 'Vitamin B5',
                        percentOfDailyNeeds: 2.56,
                      },
                      {
                        amount: '0.05mg',
                        indented: false,
                        name: 'Vitamin B6',
                        percentOfDailyNeeds: 2.32,
                      },
                      {
                        amount: '0.29mg',
                        indented: false,
                        name: 'Zinc',
                        percentOfDailyNeeds: 1.96,
                      },
                      {
                        amount: '76IU',
                        indented: false,
                        name: 'Vitamin A',
                        percentOfDailyNeeds: 1.53,
                      },
                    ],
                    protein: '3g',
                  },
                },
              },
              schema: resolver(
                v.pipe(
                  v.object({
                    bad: v.pipe(
                      v.array(
                        v.object({
                          amount: v.pipe(v.string(), v.minCodePoints(1)),
                          indented: v.boolean(),
                          name: v.pipe(v.string(), v.minCodePoints(1)),
                          percentOfDailyNeeds: v.number(),
                        }),
                      ),
                      v.minLength(0),
                      v.check((input) => new Set(input).size === input.length),
                    ),
                    calories: v.pipe(v.string(), v.minCodePoints(1)),
                    carbs: v.pipe(v.string(), v.minCodePoints(1)),
                    fat: v.pipe(v.string(), v.minCodePoints(1)),
                    good: v.pipe(
                      v.array(
                        v.object({
                          amount: v.pipe(v.string(), v.minCodePoints(1)),
                          indented: v.boolean(),
                          name: v.pipe(v.string(), v.minCodePoints(1)),
                          percentOfDailyNeeds: v.number(),
                        }),
                      ),
                      v.minLength(0),
                      v.check((input) => new Set(input).size === input.length),
                    ),
                    protein: v.pipe(v.string(), v.minCodePoints(1)),
                  }),
                  v.description(''),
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
      summary: 'Nutrition by ID',
      tags: ['recipes'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [1003464] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/recipes/:id/nutritionWidget.png',
    describeRoute({
      deprecated: false,
      description: "Visualize a recipe's nutritional information as an image.",
      externalDocs: {
        description: 'Read entire docs',
        url: 'https://spoonacular.com/food-api/docs#Recipe-Nutrition-by-ID-Image',
      },
      operationId: 'recipeNutritionByIDImage',
      responses: {
        '200': {
          content: { 'image/png': { schema: resolver(v.object({})) } },
          description: 'Success',
          headers: {},
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary: 'Recipe Nutrition by ID Image',
      tags: ['recipes'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [1082038] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/recipes/:id/priceBreakdownWidget',
    describeRoute({
      deprecated: false,
      description: "Visualize a recipe's price breakdown.",
      externalDocs: {
        description: 'Read entire docs',
        url: 'https://spoonacular.com/food-api/docs#Price-Breakdown-by-ID-Widget',
      },
      operationId: 'visualizeRecipePriceBreakdownByID',
      responses: {
        '200': {
          content: { 'text/html': { schema: resolver(v.string()) } },
          description: 'Success',
          headers: {},
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary: 'Price Breakdown by ID Widget',
      tags: ['recipes'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [1082038] }),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        defaultCss: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
          v.metadata({ examples: [false] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/recipes/:id/priceBreakdownWidget.json',
    describeRoute({
      deprecated: false,
      description: "Get a recipe's price breakdown data.",
      externalDocs: {
        description: 'Read entire docs',
        url: 'https://spoonacular.com/food-api/docs#Price-Breakdown-by-ID',
      },
      operationId: 'getRecipePriceBreakdownByID',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: {
                    ingredients: [
                      {
                        amount: {
                          metric: { unit: 'g', value: 222 },
                          us: { unit: 'cups', value: 1.5 },
                        },
                        image: 'blueberries.jpg',
                        name: 'blueberries',
                        price: 174.43,
                      },
                      {
                        amount: { metric: { unit: '', value: 1 }, us: { unit: '', value: 1 } },
                        image: 'egg-white.jpg',
                        name: 'egg white',
                        price: 18.21,
                      },
                      {
                        amount: {
                          metric: { unit: 'Tbsps', value: 2 },
                          us: { unit: 'Tbsps', value: 2 },
                        },
                        image: 'flour.png',
                        name: 'flour',
                        price: 2,
                      },
                      {
                        amount: {
                          metric: { unit: 'g', value: 150 },
                          us: { unit: 'cup', value: 0.75 },
                        },
                        image: 'sugar-in-bowl.png',
                        name: 'granulated sugar',
                        price: 20.67,
                      },
                      {
                        amount: {
                          metric: { unit: 'tsp', value: 1 },
                          us: { unit: 'tsp', value: 1 },
                        },
                        image: 'lemon-juice.jpg',
                        name: 'fresh lemon juice',
                        price: 3.39,
                      },
                      {
                        amount: {
                          metric: { unit: 'pinch', value: 1 },
                          us: { unit: 'pinch', value: 1 },
                        },
                        image: 'ground-nutmeg.jpg',
                        name: 'nutmeg',
                        price: 7.39,
                      },
                      {
                        amount: { metric: { unit: '', value: 2 }, us: { unit: '', value: 2 } },
                        image: 'pie-crust.jpg',
                        name: 'pie dough round',
                        price: 364.29,
                      },
                      {
                        amount: {
                          metric: { unit: 'Tbsps', value: 2 },
                          us: { unit: 'Tbsps', value: 2 },
                        },
                        image: 'tapioca-pearls.png',
                        name: 'quick cooking tapioca',
                        price: 50.89,
                      },
                      {
                        amount: {
                          metric: { unit: 'g', value: 305 },
                          us: { unit: 'cups', value: 2.5 },
                        },
                        image: 'rhubarb.jpg',
                        name: 'trimmed rhubarb',
                        price: 185.18,
                      },
                      {
                        amount: {
                          metric: { unit: 'Tbsps', value: 0.5 },
                          us: { unit: 'Tbsps', value: 0.5 },
                        },
                        image: 'butter-sliced.jpg',
                        name: 'unsalted butter',
                        price: 6,
                      },
                    ],
                    totalCost: 832.45,
                    totalCostPerServing: 104.06,
                  },
                },
              },
              schema: resolver(
                v.pipe(
                  v.object({
                    ingredients: v.pipe(
                      v.array(
                        v.object({
                          amount: v.optional(
                            v.object({
                              metric: v.object({
                                unit: v.pipe(v.string(), v.minCodePoints(0)),
                                value: v.number(),
                              }),
                              us: v.object({
                                unit: v.pipe(v.string(), v.minCodePoints(0)),
                                value: v.number(),
                              }),
                            }),
                          ),
                          image: v.pipe(v.string(), v.minCodePoints(1)),
                          name: v.pipe(v.string(), v.minCodePoints(1)),
                          price: v.number(),
                        }),
                      ),
                      v.minLength(0),
                      v.check((input) => new Set(input).size === input.length),
                    ),
                    totalCost: v.number(),
                    totalCostPerServing: v.number(),
                  }),
                  v.description(''),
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
      summary: 'Price Breakdown by ID',
      tags: ['recipes'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [1003464] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/recipes/:id/priceBreakdownWidget.png',
    describeRoute({
      deprecated: false,
      description: "Visualize a recipe's price breakdown.",
      externalDocs: {
        description: 'Read entire docs',
        url: 'https://spoonacular.com/food-api/docs#Price-Breakdown-by-ID-Image',
      },
      operationId: 'priceBreakdownByIDImage',
      responses: {
        '200': {
          content: { 'image/png': { schema: resolver(v.object({})) } },
          description: 'Success',
          headers: {},
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary: 'Price Breakdown by ID Image',
      tags: ['recipes'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [1082038] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/recipes/:id/similar',
    describeRoute({
      deprecated: false,
      description: 'Find recipes which are similar to the given one.',
      externalDocs: {
        description: 'Read entire docs',
        url: 'https://spoonacular.com/food-api/docs#Get-Similar-Recipes',
      },
      operationId: 'getSimilarRecipes',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: [
                    {
                      id: 209128,
                      imageType: 'jpg',
                      readyInMinutes: 45,
                      servings: 4,
                      sourceUrl:
                        'http://www.seriouseats.com/recipes/2008/07/grilled-romesco-style-pork-salad-recipe.html',
                      title: 'Dinner Tonight: Grilled Romesco-Style Pork',
                    },
                    {
                      id: 31868,
                      imageType: 'jpg',
                      readyInMinutes: 45,
                      servings: 2,
                      sourceUrl:
                        'http://www.seriouseats.com/recipes/2009/06/dinner-tonight-chickpea-bruschetta-babbo-nyc-recipe.html',
                      title: 'Dinner Tonight: Chickpea Bruschetta',
                    },
                  ],
                },
              },
              schema: resolver(
                v.pipe(
                  v.pipe(
                    v.array(
                      v.object({
                        id: v.pipe(v.number(), v.integer()),
                        imageType: v.pipe(v.string(), v.minCodePoints(1)),
                        readyInMinutes: v.pipe(v.number(), v.integer()),
                        servings: v.number(),
                        sourceUrl: v.pipe(v.string(), v.minCodePoints(1)),
                        title: v.pipe(v.string(), v.minCodePoints(1)),
                      }),
                    ),
                    v.minLength(0),
                    v.check((input) => new Set(input).size === input.length),
                  ),
                  v.description(''),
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
      summary: 'Get Similar Recipes',
      tags: ['recipes'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [715538] }),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        number: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '10',
          ),
          v.metadata({ examples: [10], default: 10 }),
        ),
        limitLicense: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
          v.metadata({ examples: [true] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/recipes/:id/summary',
    describeRoute({
      deprecated: false,
      description:
        'Automatically generate a short description that summarizes key information about the recipe.',
      externalDocs: {
        description: 'Read entire docs',
        url: 'https://spoonacular.com/food-api/docs#Summarize-Recipe',
      },
      operationId: 'summarizeRecipe',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: {
                    id: 4632,
                    summary:
                      "The recipe Soy-and-Ginger-Glazed Salmon with Udon Noodles can be made  <b>in approximately 1 hour and 35 minutes </b>. One portion of this dish contains about  <b>48g of protein </b>,  <b>17g of fat </b>, and a total of  <b>552 calories </b>. This recipe serves 4. For  <b>$5.91 per serving </b>, this recipe  <b>covers 47% </b> of your daily requirements of vitamins and minerals. It works well as a main course. 1 person has tried and liked this recipe. It is brought to you by Food and Wine. If you have fresh ginger, udon noodles, salmon fillets, and a few other ingredients on hand, you can make it. It is a good option if you're following a  <b>dairy free and pescatarian </b> diet. All things considered, we decided this recipe  <b>deserves a spoonacular score of 92% </b>. This score is great. If you like this recipe, take a look at these similar recipes: Salmon With Soy-ginger Noodles, Ginger-Soy Salmon With Soba Noodles, and Soy & ginger salmon with soba noodles.",
                    title: 'Soy-and-Ginger-Glazed Salmon with Udon Noodles',
                  },
                },
              },
              schema: resolver(
                v.pipe(
                  v.object({
                    id: v.pipe(v.number(), v.integer()),
                    summary: v.pipe(v.string(), v.minCodePoints(1)),
                    title: v.pipe(v.string(), v.minCodePoints(1)),
                  }),
                  v.description(''),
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
      summary: 'Summarize Recipe',
      tags: ['recipes'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [4632] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/recipes/:id/tasteWidget',
    describeRoute({
      deprecated: false,
      description:
        "Get a recipe's taste. The tastes supported are sweet, salty, sour, bitter, savory, and fatty.",
      externalDocs: {
        description: 'Read entire docs',
        url: 'https://spoonacular.com/food-api/docs#Recipe-Taste-by-ID-Widget',
      },
      operationId: 'visualizeRecipeTasteByID',
      responses: {
        '200': {
          content: { 'text/html': { schema: resolver(v.string()) } },
          description: 'Success',
          headers: {},
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary: 'Recipe Taste by ID Widget',
      tags: ['recipes'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [69095] }),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        normalize: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              v.union([v.literal(true), v.literal(false)]),
            ),
            'true',
          ),
          v.metadata({ examples: [true] }),
        ),
        rgb: v.optional(v.pipe(v.string(), v.metadata({ examples: ['75,192,192'] }))),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/recipes/:id/tasteWidget.json',
    describeRoute({
      deprecated: false,
      description:
        "Get a recipe's taste. The tastes supported are sweet, salty, sour, bitter, savory, and fatty.",
      externalDocs: {
        description: 'Read entire docs',
        url: 'https://spoonacular.com/food-api/docs#Taste-by-ID',
      },
      operationId: 'getRecipeTasteByID',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: {
                    bitterness: 12.38,
                    fattiness: 100,
                    saltiness: 26.74,
                    savoriness: 11.8,
                    sourness: 6.22,
                    spiciness: 0,
                    sweetness: 28.79,
                  },
                },
              },
              schema: resolver(
                v.pipe(
                  v.object({
                    bitterness: v.number(),
                    fattiness: v.number(),
                    saltiness: v.number(),
                    savoriness: v.number(),
                    sourness: v.number(),
                    spiciness: v.number(),
                    sweetness: v.number(),
                  }),
                  v.description(''),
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
      summary: 'Taste by ID',
      tags: ['recipes'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [69095] }),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        normalize: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              v.union([v.literal(false), v.literal(true)]),
            ),
            'true',
          ),
          v.metadata({ examples: [true] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/recipes/:id/tasteWidget.png',
    describeRoute({
      deprecated: false,
      description:
        "Get a recipe's taste as an image. The tastes supported are sweet, salty, sour, bitter, savory, and fatty.",
      externalDocs: {
        description: 'Read entire docs',
        url: 'https://spoonacular.com/food-api/docs#Recipe-Taste-by-ID-Image',
      },
      operationId: 'recipeTasteByIDImage',
      responses: {
        '200': {
          content: { 'image/png': { schema: resolver(v.object({})) } },
          description: 'Success',
          headers: {},
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary: 'Recipe Taste by ID Image',
      tags: ['recipes'],
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.metadata({ examples: [69095] }),
        ),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          normalize: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: [false] }),
          ),
          rgb: v.pipe(v.string(), v.metadata({ examples: ['75,192,192'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
