import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

export const foodHandler = new Hono()
  .get(
    '/food/converse',
    describeRoute({
      deprecated: false,
      description:
        'This endpoint can be used to have a conversation about food with the spoonacular chatbot. Use the "Get Conversation Suggests" endpoint to show your user what he or she can say.',
      externalDocs: {
        description: 'Read entire docs',
        url: 'https://spoonacular.com/food-api/docs#Talk-to-Chatbot',
      },
      operationId: 'talkToChatbot',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: {
                    answerText: "Baby, if you were a fruit you'd be a fineapple.",
                    media: [],
                  },
                },
              },
              schema: resolver(
                type({
                  answerText: type('string').narrow(
                    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                  ),
                  media: type(type({})).array(),
                }).describe(''),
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
      summary: 'Talk to Chatbot',
      tags: ['misc'],
    }),
    validator('query', type({ text: 'string', 'contextId?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/food/converse/suggest',
    describeRoute({
      deprecated: false,
      description:
        'This endpoint returns suggestions for things the user can say or ask the chatbot.',
      externalDocs: {
        description: 'Read entire docs',
        url: 'https://spoonacular.com/food-api/docs#Conversation-Suggests',
      },
      operationId: 'getConversationSuggests',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: {
                    suggests: {
                      _: [
                        { name: 'Tell me something funny' },
                        { name: 'Tell me a food fact' },
                        { name: 'Tell me a joke' },
                        { name: 'Tell me food trivia' },
                        { name: 'Tell me a fact about food' },
                      ],
                    },
                    words: [],
                  },
                },
              },
              schema: resolver(
                type({
                  suggests: type({
                    _: type(
                      type(
                        type({
                          name: type('string').narrow(
                            (data, ctx) =>
                              [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                          ),
                        }),
                      ).array(),
                    )
                      .and(type('unknown[] >= 0'))
                      .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
                  }),
                  words: type(type({})).array(),
                }).describe(''),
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
      summary: 'Conversation Suggests',
      tags: ['misc'],
    }),
    validator(
      'query',
      type({
        query: 'string',
        'number?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/food/customFoods/search',
    describeRoute({
      deprecated: false,
      description: "Search custom foods in a user's account.",
      externalDocs: {
        description: 'Read entire docs',
        url: 'https://spoonacular.com/food-api/docs#Search-Custom-Foods',
      },
      operationId: 'searchCustomFoods',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: {
                    customFoods: [
                      {
                        id: 15,
                        imageUrl: 'https://spoonacular.com/cdn/ingredients_100x100/bratwurst.jpg',
                        price: 6.9,
                        servings: 1,
                        title: 'Max Cafe Curry Bratwurst',
                      },
                    ],
                    number: 10,
                    offset: 0,
                    type: 'customFood',
                  },
                },
              },
              schema: resolver(
                type({
                  customFoods: type(
                    type(
                      type({
                        id: 'number.integer',
                        imageUrl: type('string').narrow(
                          (data, ctx) =>
                            [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                        ),
                        price: 'number',
                        servings: 'number',
                        title: type('string').narrow(
                          (data, ctx) =>
                            [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                        ),
                      }),
                    ).array(),
                  )
                    .and(type('unknown[] >= 0'))
                    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
                  number: 'number.integer',
                  offset: 'number.integer',
                  type: type('string').narrow(
                    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                  ),
                }).describe(''),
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
      summary: 'Search Custom Foods',
      tags: ['misc'],
    }),
    validator(
      'query',
      type({
        'query?': 'string',
        username: 'string',
        hash: 'string',
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 900'),
        'number?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/food/detect',
    describeRoute({
      deprecated: false,
      description:
        'Take any text and find all mentions of food contained within it. This task is also called Named Entity Recognition (NER). In this case, the entities are foods. Either dishes, such as pizza or cheeseburger, or ingredients, such as cucumber or almonds.',
      externalDocs: {
        description: 'Read entire docs',
        url: 'https://spoonacular.com/food-api/docs#Detect-Food-in-Text',
      },
      operationId: 'detectFoodInText',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: {
                    annotations: [
                      {
                        annotation: 'cheeseburger',
                        image: 'https://spoonacular.com/menuItemImages/cheeseburger.jpg',
                        tag: 'dish',
                      },
                      {
                        annotation: 'mushrooms',
                        image: 'https://spoonacular.com/cdn/ingredients_100x100/mushrooms.png',
                        tag: 'ingredient',
                      },
                      {
                        annotation: 'pepperoni',
                        image: 'https://spoonacular.com/cdn/ingredients_100x100/pepperoni.png',
                        tag: 'ingredient',
                      },
                      {
                        annotation: 'tomatoes',
                        image: 'https://spoonacular.com/cdn/ingredients_100x100/tomato.png',
                        tag: 'ingredient',
                      },
                      {
                        annotation: 'cheddar',
                        image: 'https://spoonacular.com/cdn/ingredients_100x100/cheddar-cheese.png',
                        tag: 'ingredient',
                      },
                      {
                        annotation: 'tacos',
                        image: 'https://spoonacular.com/menuItemImages/taco-isolated.jpg',
                        tag: 'dish',
                      },
                      {
                        annotation: 'pizza',
                        image: 'https://spoonacular.com/menuItemImages/cheese-pizza.png',
                        tag: 'dish',
                      },
                    ],
                  },
                },
              },
              schema: resolver(
                type({
                  annotations: type(
                    type(
                      type({
                        annotation: type('string').narrow(
                          (data, ctx) =>
                            [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                        ),
                        image: type('string').narrow(
                          (data, ctx) =>
                            [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                        ),
                        tag: type('string').narrow(
                          (data, ctx) =>
                            [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                        ),
                      }),
                    ).array(),
                  )
                    .and(type('unknown[] >= 0'))
                    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
                }).describe(''),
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
      summary: 'Detect Food in Text',
      tags: ['misc'],
    }),
    validator(
      'header',
      type({
        'content-type?':
          "'application/x-www-form-urlencoded' | 'application/json' | 'multipart/form-data'",
      }),
    ),
    validator('form', type('string')),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/food/images/analyze',
    describeRoute({
      deprecated: false,
      description:
        'Analyze a food image. The API tries to classify the image, guess the nutrition, and find a matching recipes.',
      externalDocs: {
        description: 'Read entire docs',
        url: 'https://spoonacular.com/food-api/docs#Image-Analysis-by-URL',
      },
      operationId: 'imageAnalysisByURL',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: {
                    category: { name: 'burger', probability: 0.9998999999999999 },
                    nutrition: {
                      calories: {
                        confidenceRange95Percent: { max: 571.98, min: 428.97 },
                        standardDeviation: 182.4,
                        unit: 'calories',
                        value: 508,
                      },
                      carbs: {
                        confidenceRange95Percent: { max: 44.96, min: 29.74 },
                        standardDeviation: 19.42,
                        unit: 'g',
                        value: 40,
                      },
                      fat: {
                        confidenceRange95Percent: { max: 32.95, min: 21.29 },
                        standardDeviation: 14.88,
                        unit: 'g',
                        value: 21,
                      },
                      protein: {
                        confidenceRange95Percent: { max: 33.7, min: 22.58 },
                        standardDeviation: 14.19,
                        unit: 'g',
                        value: 29,
                      },
                      recipesUsed: 25,
                    },
                    recipes: [
                      {
                        id: 477749,
                        imageType: 'jpg',
                        title: 'Burger Club: Award-Winning Logan County Burger Patty Melt',
                        url: 'http://www.barbarabakes.com/2010/05/burger-club-award-winning-logan-county/',
                      },
                      {
                        id: 493632,
                        imageType: 'jpg',
                        title: 'New York Burger Week: Pretzel Burger with Beer Cheese',
                        url: 'http://www.foodrepublic.com/2013/09/23/new-york-burger-week-pretzel-burger-beer-cheese',
                      },
                      {
                        id: 23359,
                        imageType: 'jpg',
                        title: 'Beef Burger Recipe (elvis Burger With Salad & Gherkin)',
                        url: 'http://www.jamieoliver.com/recipes/beef-recipes/elvis-burger-with-pickled-gherkin',
                      },
                      {
                        id: 149115,
                        imageType: 'jpg',
                        title: "Surf N' Turf Burger (Grilled Burger with Lobster and Bacon)",
                        url: 'http://www.seriouseats.com/recipes/2013/06/lobster-bacon-burger-recipe.html',
                      },
                      {
                        id: 861442,
                        imageType: 'jpg',
                        title: 'Istanbul-Style Wet Burger (Islak Burger)',
                        url: 'http://www.epicurious.com/recipes/food/views/istanbul-style-wet-burger-islak-burger?mbid=nl_02272017_Daily_CTN_PM+(1)',
                      },
                      {
                        id: 600423,
                        imageType: 'jpg',
                        title: 'Rajma Burger (Red Kidney Beans Burger)',
                        url: 'http://www.spiceupthecurry.com/rajma-burger-red-kidney-beans-burger/',
                      },
                      {
                        id: 493634,
                        imageType: 'jpg',
                        title: 'Chicago Burger Week: The Chicago Deep Dish Pizza Burger',
                        url: 'http://www.foodrepublic.com/2013/09/30/chicago-burger-week-chicago-deep-dish-pizza-burger',
                      },
                      {
                        id: 487346,
                        imageType: 'jpg',
                        title: 'aloo tikki burger , north indian style aloo tikki burger',
                        url: 'http://www.vegrecipesofindia.com/aloo-tikki-burger/',
                      },
                      {
                        id: 607330,
                        imageType: 'jpg',
                        title: 'Aloo Tikki Burger | How to make aloo tikki burger at home',
                        url: 'http://www.spiceupthecurry.com/aloo-tikki-burger-recipe/',
                      },
                    ],
                  },
                },
              },
              schema: resolver(
                type({
                  category: type({
                    name: type('string').narrow(
                      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                    ),
                    probability: 'number',
                  }),
                  nutrition: type({
                    calories: type({
                      confidenceRange95Percent: type({ max: 'number', min: 'number' }),
                      standardDeviation: 'number',
                      unit: type('string').narrow(
                        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                      ),
                      value: 'number',
                    }),
                    carbs: type({
                      confidenceRange95Percent: type({ max: 'number', min: 'number' }),
                      standardDeviation: 'number',
                      unit: type('string').narrow(
                        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                      ),
                      value: 'number',
                    }),
                    fat: type({
                      confidenceRange95Percent: type({ max: 'number', min: 'number' }),
                      standardDeviation: 'number',
                      unit: type('string').narrow(
                        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                      ),
                      value: 'number',
                    }),
                    protein: type({
                      confidenceRange95Percent: type({ max: 'number', min: 'number' }),
                      standardDeviation: 'number',
                      unit: type('string').narrow(
                        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                      ),
                      value: 'number',
                    }),
                    recipesUsed: 'number.integer',
                  }),
                  recipes: type(
                    type(
                      type({
                        id: 'number.integer',
                        imageType: type('string').narrow(
                          (data, ctx) =>
                            [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                        ),
                        title: type('string').narrow(
                          (data, ctx) =>
                            [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                        ),
                        url: type('string').narrow(
                          (data, ctx) =>
                            [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                        ),
                      }),
                    ).array(),
                  )
                    .and(type('unknown[] >= 0'))
                    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
                }).describe(''),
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
      summary: 'Image Analysis by URL',
      tags: ['misc'],
    }),
    validator('query', type({ imageUrl: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/food/images/classify',
    describeRoute({
      deprecated: false,
      description: 'Classify a food image.',
      externalDocs: {
        description: 'Read entire docs',
        url: 'https://spoonacular.com/food-api/docs#Image-Classification-by-URL',
      },
      operationId: 'imageClassificationByURL',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { 'example-1': { value: { category: 'burger', probability: 0.91354 } } },
              schema: resolver(
                type({
                  category: type('string').narrow(
                    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                  ),
                  probability: 'number',
                }).describe(''),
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
      summary: 'Image Classification by URL',
      tags: ['misc'],
    }),
    validator('query', type({ imageUrl: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/food/ingredients/autocomplete',
    describeRoute({
      deprecated: false,
      description: 'Autocomplete the entry of an ingredient.',
      externalDocs: {
        description: 'Read entire docs',
        url: 'https://spoonacular.com/food-api/docs#Autocomplete-Ingredient-Search',
      },
      operationId: 'autocompleteIngredientSearch',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: [
                    {
                      aisle: 'Produce',
                      id: 9003,
                      image: 'apple.jpg',
                      name: 'apple',
                      possibleUnits: [
                        'small',
                        'large',
                        'piece',
                        'slice',
                        'g',
                        'extra small',
                        'medium',
                        'oz',
                        'cup slice',
                        'cup',
                        'serving',
                      ],
                    },
                    {
                      aisle: 'Canned and Jarred',
                      id: 9019,
                      image: 'applesauce.png',
                      name: 'applesauce',
                      possibleUnits: ['g', 'oz', 'cup', 'serving', 'tablespoon'],
                    },
                    {
                      aisle: 'Beverages',
                      id: 9016,
                      image: 'apple-juice.jpg',
                      name: 'apple juice',
                      possibleUnits: [
                        'g',
                        'drink box',
                        'fl oz',
                        'oz',
                        'teaspoon',
                        'cup',
                        'serving',
                        'tablespoon',
                      ],
                    },
                    {
                      aisle: 'Beverages',
                      id: 1009016,
                      image: 'apple-cider.jpg',
                      name: 'apple cider',
                      possibleUnits: [
                        'g',
                        'drink box',
                        'fl oz',
                        'oz',
                        'teaspoon',
                        'bottle NFS',
                        'cup',
                        'serving',
                        'tablespoon',
                      ],
                    },
                    {
                      aisle: 'Nut butters, Jams, and Honey',
                      id: 10019297,
                      image: 'apple-jelly.jpg',
                      name: 'apple jelly',
                      possibleUnits: [
                        'g',
                        'oz',
                        'packet',
                        'teaspoon',
                        'cup',
                        'serving',
                        'tablespoon',
                      ],
                    },
                  ],
                },
              },
              schema: resolver(
                type(
                  type(
                    type({
                      'aisle?': type('string').narrow(
                        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                      ),
                      'id?': 'number.integer',
                      image: type('string').narrow(
                        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                      ),
                      name: type('string').narrow(
                        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                      ),
                      'possibleUnits?': 'string[]',
                    }),
                  ).array(),
                )
                  .and(type('unknown[] >= 0'))
                  .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
                  .describe(''),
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
      summary: 'Autocomplete Ingredient Search',
      tags: ['ingredients'],
    }),
    validator(
      'query',
      type({
        'query?': 'string',
        'number?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'metaInformation?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'intolerances?': 'string',
        'language?': "'en' | 'de'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/food/ingredients/glycemicLoad',
    describeRoute({
      deprecated: false,
      description:
        'Retrieve the glycemic index for a list of ingredients and compute the individual and total glycemic load.',
      externalDocs: {
        description: 'Read entire docs',
        url: 'https://spoonacular.com/food-api/docs#Compute-Glycemic-Load',
      },
      operationId: 'computeGlycemicLoad',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: {
                    ingredients: [
                      { glycemicIndex: 52.67, glycemicLoad: 5.59, id: 9148, original: '1 kiwi' },
                      {
                        glycemicIndex: 61.19,
                        glycemicLoad: 178.05,
                        id: 20444,
                        original: '2 cups rice',
                      },
                      {
                        glycemicIndex: 0,
                        glycemicLoad: 0,
                        id: 14412,
                        original: '2 glasses of water',
                      },
                    ],
                    totalGlycemicLoad: 183.64,
                  },
                },
              },
              schema: resolver(
                type({
                  ingredients: type(
                    type(
                      type({
                        glycemicIndex: 'number',
                        glycemicLoad: 'number',
                        id: 'number.integer',
                        original: type('string').narrow(
                          (data, ctx) =>
                            [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                        ),
                      }),
                    ).array(),
                  )
                    .and(type('unknown[] >= 0'))
                    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
                  totalGlycemicLoad: 'number',
                }).describe(''),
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
      summary: 'Compute Glycemic Load',
      tags: ['recipes'],
    }),
    validator('query', type({ 'language?': "'en' | 'de'" })),
    validator('json', type({ ingredients: 'string[]' }).describe('')),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/food/ingredients/map',
    describeRoute({
      deprecated: false,
      description: 'Map a set of ingredients to products you can buy in the grocery store.',
      externalDocs: {
        description: 'Read entire docs',
        url: 'https://spoonacular.com/food-api/docs#Map-Ingredients-to-Grocery-Products',
      },
      operationId: 'mapIngredientsToGroceryProducts',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: [
                    {
                      ingredientImage: 'egg.png',
                      meta: ['egg'],
                      original: 'eggs',
                      originalName: 'eggs',
                      products: [
                        {
                          id: 209945,
                          title: 'Crystal Farms Eggs - Fresh Accents Peeled Hard Cooked 2 ct Packs',
                          upc: '075925889498',
                        },
                        {
                          id: 214723,
                          title: 'Organic Valley Eggs - Organic Medium Brown',
                          upc: '093966811100',
                        },
                        {
                          id: 183228,
                          title: "Eggland's Best Grade A Eggs Jumbo - 12 CT",
                          upc: '715141328615',
                        },
                      ],
                    },
                    {
                      ingredientImage: 'raw-bacon.png',
                      meta: ['bacon'],
                      original: 'bacon',
                      originalName: 'bacon',
                      products: [
                        {
                          id: 159164,
                          title: 'Wright Bacon - Naturally Hickory Smoked',
                          upc: '079621461552',
                        },
                        { id: 87924, title: 'Sugardale Bacon', upc: '073890006025' },
                        {
                          id: 213315,
                          title: 'John Morrell Bacon - Applewood Smoked',
                          upc: '070100060877',
                        },
                        {
                          id: 94585,
                          title: 'Hormel Black Label Bacon Thick Cut',
                          upc: '037600153041',
                        },
                      ],
                    },
                  ],
                },
              },
              schema: resolver(
                type(
                  type(
                    type({
                      ingredientImage: type('string').narrow(
                        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                      ),
                      meta: 'string[]',
                      original: type('string').narrow(
                        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                      ),
                      originalName: type('string').narrow(
                        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                      ),
                      products: type(
                        type(
                          type({
                            id: 'number.integer',
                            title: type('string').narrow(
                              (data, ctx) =>
                                [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                            ),
                            upc: type('string').narrow(
                              (data, ctx) =>
                                [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                            ),
                          }),
                        ).array(),
                      )
                        .and(type('unknown[] >= 0'))
                        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
                    }),
                  ).array(),
                )
                  .and(type('unknown[] >= 0'))
                  .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
                  .describe(''),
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
      summary: 'Map Ingredients to Grocery Products',
      tags: ['ingredients'],
    }),
    validator('json', type({ ingredients: 'string[]', servings: 'number' }).describe('')),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/food/ingredients/search',
    describeRoute({
      deprecated: false,
      description:
        'Search for simple whole foods (e.g. fruits, vegetables, nuts, grains, meat, fish, dairy etc.).',
      externalDocs: {
        description: 'Read entire docs',
        url: 'https://spoonacular.com/food-api/docs#Ingredient-Search',
      },
      operationId: 'ingredientSearch',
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
                      { id: 19400, image: 'banana-chips.jpg', name: 'banana chips' },
                      { id: 93779, image: 'limoncello.jpg', name: 'banana liqueur' },
                    ],
                    totalResults: 13,
                  },
                },
              },
              schema: resolver(
                type({
                  number: 'number.integer',
                  offset: 'number.integer',
                  results: type(
                    type(
                      type({
                        id: 'number.integer',
                        image: type('string').narrow(
                          (data, ctx) =>
                            [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                        ),
                        name: type('string').narrow(
                          (data, ctx) =>
                            [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                        ),
                      }),
                    ).array(),
                  )
                    .and(type('unknown[] >= 0'))
                    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
                  totalResults: 'number.integer',
                }).describe(''),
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
      summary: 'Ingredient Search',
      tags: ['ingredients'],
    }),
    validator(
      'query',
      type({
        'query?': 'string',
        'addChildren?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'minProteinPercent?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'maxProteinPercent?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'minFatPercent?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'maxFatPercent?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'minCarbsPercent?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'maxCarbsPercent?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'metaInformation?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'intolerances?': 'string',
        'sort?': 'string',
        'sortDirection?': 'string',
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 900'),
        'number?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'language?': "'en' | 'de'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/food/ingredients/substitutes',
    describeRoute({
      deprecated: false,
      description: 'Search for substitutes for a given ingredient.',
      externalDocs: {
        description: 'Read entire docs',
        url: 'https://spoonacular.com/food-api/docs#Get-Ingredient-Substitutes',
      },
      operationId: 'getIngredientSubstitutes',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: {
                    ingredient: 'butter',
                    message: 'Found 4 substitutes for the ingredient.',
                    substitutes: [
                      '1 cup = 7/8 cup shortening and 1/2 tsp salt',
                      '1 cup = 7/8 cup vegetable oil + 1/2 tsp salt',
                      '1/2 cup = 1/4 cup buttermilk + 1/4 cup unsweetened applesauce',
                      '1 cup = 1 cup margarine',
                    ],
                  },
                },
              },
              schema: resolver(
                type({
                  ingredient: type('string').narrow(
                    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                  ),
                  message: type('string').narrow(
                    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                  ),
                  substitutes: 'string[]',
                }).describe(''),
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
      summary: 'Get Ingredient Substitutes',
      tags: ['ingredients'],
    }),
    validator('query', type({ ingredientName: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/food/ingredients/:id/amount',
    describeRoute({
      deprecated: false,
      description:
        'Compute the amount you need of a certain ingredient for a certain nutritional goal. For example, how much pineapple do you have to eat to get 10 grams of protein?',
      externalDocs: {
        description: 'Read entire docs',
        url: 'https://spoonacular.com/food-api/docs#Compute-Ingredient-Amount',
      },
      operationId: 'computeIngredientAmount',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { 'example-1': { value: { amount: 65.32, unit: 'oz' } } },
              schema: resolver(
                type({
                  amount: 'number',
                  unit: type('string').narrow(
                    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                  ),
                }).describe(''),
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
      summary: 'Compute Ingredient Amount',
      tags: ['ingredients'],
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    validator(
      'query',
      type({
        nutrient: 'string',
        target: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'unit?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/food/ingredients/:id/information',
    describeRoute({
      deprecated: false,
      description:
        'Use an ingredient id to get all available information about an ingredient, such as its image and supermarket aisle.',
      externalDocs: {
        description: 'Read entire docs',
        url: 'https://spoonacular.com/food-api/docs#Get-Ingredient-Information',
      },
      operationId: 'getIngredientInformation',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: {
                    aisle: 'Produce',
                    amount: 1,
                    categoryPath: ['tropical fruit', 'fruit'],
                    consistency: 'solid',
                    estimatedCost: { unit: 'US Cents', value: 299 },
                    id: 9266,
                    image: 'pineapple.jpg',
                    meta: [],
                    name: 'pineapples',
                    nameClean: 'pineapple',
                    nutrition: {
                      caloricBreakdown: {
                        percentCarbs: 94.18,
                        percentFat: 1.94,
                        percentProtein: 3.88,
                      },
                      nutrients: [
                        {
                          amount: 452.5,
                          name: 'Calories',
                          percentOfDailyNeeds: 22.63,
                          unit: 'cal',
                        },
                        { amount: 1.09, name: 'Fat', percentOfDailyNeeds: 1.67, unit: 'g' },
                        {
                          amount: 0.08,
                          name: 'Saturated Fat',
                          percentOfDailyNeeds: 0.51,
                          unit: 'g',
                        },
                        {
                          amount: 118.74,
                          name: 'Carbohydrates',
                          percentOfDailyNeeds: 39.58,
                          unit: 'g',
                        },
                        {
                          amount: 106.07,
                          name: 'Net Carbohydrates',
                          percentOfDailyNeeds: 38.57,
                          unit: 'g',
                        },
                        { amount: 89.14, name: 'Sugar', percentOfDailyNeeds: 99.05, unit: 'g' },
                        { amount: 0, name: 'Cholesterol', percentOfDailyNeeds: 0, unit: 'mg' },
                        { amount: 9.05, name: 'Sodium', percentOfDailyNeeds: 0.39, unit: 'mg' },
                        { amount: 4.89, name: 'Protein', percentOfDailyNeeds: 9.77, unit: 'g' },
                        {
                          amount: 432.59,
                          name: 'Vitamin C',
                          percentOfDailyNeeds: 524.35,
                          unit: 'mg',
                        },
                        {
                          amount: 8.39,
                          name: 'Manganese',
                          percentOfDailyNeeds: 419.47,
                          unit: 'mg',
                        },
                        { amount: 12.67, name: 'Fiber', percentOfDailyNeeds: 50.68, unit: 'g' },
                        {
                          amount: 1.01,
                          name: 'Vitamin B6',
                          percentOfDailyNeeds: 50.68,
                          unit: 'mg',
                        },
                        { amount: 1, name: 'Copper', percentOfDailyNeeds: 49.78, unit: 'mg' },
                        {
                          amount: 0.72,
                          name: 'Vitamin B1',
                          percentOfDailyNeeds: 47.66,
                          unit: 'mg',
                        },
                        { amount: 162.9, name: 'Folate', percentOfDailyNeeds: 40.73, unit: 'µg' },
                        {
                          amount: 986.45,
                          name: 'Potassium',
                          percentOfDailyNeeds: 28.18,
                          unit: 'mg',
                        },
                        {
                          amount: 108.6,
                          name: 'Magnesium',
                          percentOfDailyNeeds: 27.15,
                          unit: 'mg',
                        },
                        {
                          amount: 4.53,
                          name: 'Vitamin B3',
                          percentOfDailyNeeds: 22.63,
                          unit: 'mg',
                        },
                        {
                          amount: 1.93,
                          name: 'Vitamin B5',
                          percentOfDailyNeeds: 19.28,
                          unit: 'mg',
                        },
                        {
                          amount: 0.29,
                          name: 'Vitamin B2',
                          percentOfDailyNeeds: 17.04,
                          unit: 'mg',
                        },
                        { amount: 2.62, name: 'Iron', percentOfDailyNeeds: 14.58, unit: 'mg' },
                        { amount: 117.65, name: 'Calcium', percentOfDailyNeeds: 11.77, unit: 'mg' },
                        { amount: 524.9, name: 'Vitamin A', percentOfDailyNeeds: 10.5, unit: 'IU' },
                        { amount: 1.09, name: 'Zinc', percentOfDailyNeeds: 7.24, unit: 'mg' },
                        { amount: 72.4, name: 'Phosphorus', percentOfDailyNeeds: 7.24, unit: 'mg' },
                        { amount: 6.34, name: 'Vitamin K', percentOfDailyNeeds: 6.03, unit: 'µg' },
                        { amount: 0.91, name: 'Selenium', percentOfDailyNeeds: 1.29, unit: 'µg' },
                        { amount: 0.18, name: 'Vitamin E', percentOfDailyNeeds: 1.21, unit: 'mg' },
                      ],
                      properties: [
                        { amount: 58.67, name: 'Glycemic Index', unit: '' },
                        { amount: 62.23, name: 'Glycemic Load', unit: '' },
                      ],
                      weightPerServing: { amount: 905, unit: 'g' },
                    },
                    original: 'pineapples',
                    originalName: 'pineapples',
                    possibleUnits: ['piece', 'slice', 'fruit', 'g', 'oz', 'cup', 'serving'],
                    shoppingListUnits: ['pieces'],
                    unit: '',
                    unitLong: '',
                    unitShort: '',
                  },
                },
              },
              schema: resolver(
                type({
                  aisle: type('string').narrow(
                    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                  ),
                  amount: 'number',
                  categoryPath: 'string[]',
                  consistency: type('string').narrow(
                    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                  ),
                  estimatedCost: type({
                    unit: type('string').narrow(
                      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                    ),
                    value: 'number',
                  }),
                  id: 'number.integer',
                  image: type('string').narrow(
                    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                  ),
                  meta: type(type({})).array(),
                  name: type('string').narrow(
                    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                  ),
                  nameClean: type('string').narrow(
                    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                  ),
                  nutrition: type({
                    caloricBreakdown: type({
                      percentCarbs: 'number',
                      percentFat: 'number',
                      percentProtein: 'number',
                    }),
                    nutrients: type(
                      type(
                        type({
                          amount: 'number',
                          name: type('string').narrow(
                            (data, ctx) =>
                              [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                          ),
                          percentOfDailyNeeds: 'number',
                          unit: type('string').narrow(
                            (data, ctx) =>
                              [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                          ),
                        }),
                      ).array(),
                    )
                      .and(type('unknown[] >= 0'))
                      .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
                    properties: type(
                      type(
                        type({
                          amount: 'number',
                          name: type('string').narrow(
                            (data, ctx) =>
                              [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                          ),
                          unit: 'string',
                        }),
                      ).array(),
                    )
                      .and(type('unknown[] >= 0'))
                      .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
                    weightPerServing: type({
                      amount: 'number',
                      unit: type('string').narrow(
                        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                      ),
                    }),
                  }),
                  original: type('string').narrow(
                    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                  ),
                  originalName: type('string').narrow(
                    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                  ),
                  possibleUnits: 'string[]',
                  shoppingListUnits: 'string[]',
                  unit: 'string',
                  unitLong: 'string',
                  unitShort: 'string',
                }).describe(''),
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
      summary: 'Get Ingredient Information',
      tags: ['ingredients'],
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    validator(
      'query',
      type({
        'amount?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'unit?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/food/ingredients/:id/substitutes',
    describeRoute({
      deprecated: false,
      description: 'Search for substitutes for a given ingredient.',
      externalDocs: {
        description: 'Read entire docs',
        url: 'https://spoonacular.com/food-api/docs#Get-Ingredient-Substitutes-by-ID',
      },
      operationId: 'getIngredientSubstitutesByID',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: {
                    ingredient: 'butter',
                    message: 'Found 4 substitutes for the ingredient.',
                    substitutes: [
                      '1 cup = 7/8 cup shortening and 1/2 tsp salt',
                      '1 cup = 7/8 cup vegetable oil + 1/2 tsp salt',
                      '1/2 cup = 1/4 cup buttermilk + 1/4 cup unsweetened applesauce',
                      '1 cup = 1 cup margarine',
                    ],
                  },
                },
              },
              schema: resolver(
                type({
                  ingredient: type('string').narrow(
                    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                  ),
                  message: type('string').narrow(
                    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                  ),
                  substitutes: 'string[]',
                }).describe(''),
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
      summary: 'Get Ingredient Substitutes by ID',
      tags: ['ingredients'],
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/food/jokes/random',
    describeRoute({
      deprecated: false,
      description:
        'Get a random joke that is related to food. Caution: this is an endpoint for adults!',
      externalDocs: {
        description: 'Read entire docs',
        url: 'https://spoonacular.com/food-api/docs#Random-Food-Joke',
      },
      operationId: 'getARandomFoodJoke',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: { text: 'Any salad can be a Caesar salad if you stab it enough.' },
                },
              },
              schema: resolver(
                type({
                  text: type('string').narrow(
                    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                  ),
                }).describe(''),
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
      summary: 'Random Food Joke',
      tags: ['misc'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/food/menuItems/search',
    describeRoute({
      deprecated: false,
      description:
        "Search over 115,000 menu items from over 800 fast food and chain restaurants. For example, McDonald's Big Mac or Starbucks Mocha.",
      externalDocs: {
        description: 'Read entire docs',
        url: 'https://spoonacular.com/food-api/docs#Search-Menu-Items',
      },
      operationId: 'searchMenuItems',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: {
                    menuItems: [
                      {
                        id: 419357,
                        image: 'https://images.spoonacular.com/file/wximages/419357-312x231.png',
                        imageType: 'png',
                        restaurantChain: 'Hooters',
                        servings: { number: 1, size: 2, unit: 'oz' },
                        title: 'Burger Sliders',
                      },
                      {
                        id: 424571,
                        image: 'https://images.spoonacular.com/file/wximages/424571-312x231.png',
                        imageType: 'png',
                        restaurantChain: 'Burger King',
                        servings: { number: 1, size: 2, unit: 'oz' },
                        title: 'Bacon King Burger',
                      },
                    ],
                    number: 2,
                    offset: 0,
                    totalMenuItems: 6749,
                    type: 'menuItem',
                  },
                },
              },
              schema: resolver(
                type({
                  menuItems: type(
                    type(
                      type({
                        id: 'number.integer',
                        image: type('string').narrow(
                          (data, ctx) =>
                            [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                        ),
                        imageType: type('string').narrow(
                          (data, ctx) =>
                            [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                        ),
                        restaurantChain: type('string').narrow(
                          (data, ctx) =>
                            [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                        ),
                        'servings?': type({
                          number: 'number',
                          size: 'number',
                          unit: type('string').narrow(
                            (data, ctx) =>
                              [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                          ),
                        }),
                        title: type('string').narrow(
                          (data, ctx) =>
                            [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                        ),
                      }),
                    ).array(),
                  )
                    .and(type('unknown[] >= 0'))
                    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
                  number: 'number.integer',
                  offset: 'number.integer',
                  totalMenuItems: 'number.integer',
                  type: type('string').narrow(
                    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                  ),
                }).describe(''),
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
      summary: 'Search Menu Items',
      tags: ['menu items'],
    }),
    validator(
      'query',
      type({
        'query?': 'string',
        'minCalories?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'maxCalories?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'minCarbs?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'maxCarbs?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'minProtein?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'maxProtein?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'minFat?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'maxFat?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'addMenuItemInformation?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .to('false | true'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 900'),
        'number?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/food/menuItems/suggest',
    describeRoute({
      deprecated: false,
      description:
        'Generate suggestions for menu items based on a (partial) query. The matches will be found by looking in the title only.',
      externalDocs: {
        description: 'Read entire docs',
        url: 'https://spoonacular.com/food-api/docs#Autocomplete-Menu-Item-Search',
      },
      operationId: 'autocompleteMenuItemSearch',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: {
                    results: [
                      { id: 253419, title: 'pei wei asian diner thai chicken lettuce wraps' },
                      {
                        id: 380722,
                        title: "camille's chicken caesar salad includes 2 oz. caesar dressing",
                      },
                    ],
                  },
                },
              },
              schema: resolver(
                type({
                  results: type(
                    type(
                      type({
                        id: 'number.integer',
                        title: type('string').narrow(
                          (data, ctx) =>
                            [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                        ),
                      }),
                    ).array(),
                  )
                    .and(type('unknown[] >= 0'))
                    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
                }).describe(''),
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
      summary: 'Autocomplete Menu Item Search',
      tags: ['menu items'],
    }),
    validator(
      'query',
      type({
        query: 'string',
        'number?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('number >= 1 & number <= 25'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/food/menuItems/:id',
    describeRoute({
      deprecated: false,
      description:
        'Use a menu item id to get all available information about a menu item, such as nutrition.',
      externalDocs: {
        description: 'Read entire docs',
        url: 'https://spoonacular.com/food-api/docs#Get-Menu-Item-Information',
      },
      operationId: 'getMenuItemInformation',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: {
                    badges: [],
                    breadcrumbs: ['burger', 'main course', 'food product category'],
                    generatedText: '',
                    id: 424571,
                    imageType: 'png',
                    likes: 0,
                    nutrition: {
                      caloricBreakdown: { percentCarbs: 35, percentFat: 30, percentProtein: 35 },
                      nutrients: [
                        { amount: 69, name: 'Fat', percentOfDailyNeeds: 30, unit: 'g' },
                        { amount: 57, name: 'Protein', percentOfDailyNeeds: 35, unit: 'g' },
                        { amount: 1040, name: 'Calories', percentOfDailyNeeds: 50, unit: 'cal' },
                        { amount: 48, name: 'Carbohydrates', percentOfDailyNeeds: 35, unit: 'g' },
                      ],
                    },
                    price: 2.35,
                    restaurantChain: 'Burger King',
                    servings: { number: 1, size: 2, unit: 'oz' },
                    spoonacularScore: 12.5,
                    title: 'Bacon King Burger',
                  },
                },
              },
              schema: resolver(
                type({
                  badges: 'string[]',
                  breadcrumbs: 'string[]',
                  'generatedText?': 'string',
                  id: 'number.integer',
                  imageType: type('string').narrow(
                    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                  ),
                  likes: 'number',
                  nutrition: type({
                    caloricBreakdown: type({
                      percentCarbs: 'number',
                      percentFat: 'number',
                      percentProtein: 'number',
                    }),
                    nutrients: type(
                      type(
                        type({
                          amount: 'number',
                          name: type('string').narrow(
                            (data, ctx) =>
                              [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                          ),
                          percentOfDailyNeeds: 'number',
                          unit: type('string').narrow(
                            (data, ctx) =>
                              [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                          ),
                        }),
                      ).array(),
                    )
                      .and(type('unknown[] >= 0'))
                      .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
                  }),
                  'price?': 'number',
                  restaurantChain: type('string').narrow(
                    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                  ),
                  servings: type({
                    number: 'number',
                    size: 'number',
                    unit: type('string').narrow(
                      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                    ),
                  }),
                  'spoonacularScore?': 'number',
                  title: type('string').narrow(
                    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                  ),
                }).describe(''),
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
      summary: 'Get Menu Item Information',
      tags: ['menu items'],
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/food/menuItems/:id/nutritionLabel',
    describeRoute({
      deprecated: false,
      description: "Visualize a menu item's nutritional label information as HTML including CSS.",
      externalDocs: {
        description: 'Read entire docs',
        url: 'https://spoonacular.com/food-api/docs#Menu-Item-Nutrition-Label-Widget',
      },
      operationId: 'menuItemNutritionLabelWidget',
      responses: {
        '200': {
          content: { 'text/html': { schema: resolver(type('string')) } },
          description: 'Success',
          headers: {},
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary: 'Menu Item Nutrition Label Widget',
      tags: ['menu items'],
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    validator(
      'query',
      type({
        'defaultCss?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'showOptionalNutrients?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'showZeroValues?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'showIngredients?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/food/menuItems/:id/nutritionLabel.png',
    describeRoute({
      deprecated: false,
      description: "Visualize a menu item's nutritional label information as an image.",
      externalDocs: {
        description: 'Read entire docs',
        url: 'https://spoonacular.com/food-api/docs#Menu-Item-Nutrition-Label-Image',
      },
      operationId: 'menuItemNutritionLabelImage',
      responses: {
        '200': {
          content: { 'image/png': { schema: resolver(type({})) } },
          description: 'Success',
          headers: {},
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary: 'Menu Item Nutrition Label Image',
      tags: ['menu items'],
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    validator(
      'query',
      type({
        'showOptionalNutrients?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'showZeroValues?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'showIngredients?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/food/menuItems/:id/nutritionWidget',
    describeRoute({
      deprecated: false,
      description: "Visualize a menu item's nutritional information as HTML including CSS.",
      externalDocs: {
        description: 'Read entire docs',
        url: 'https://spoonacular.com/food-api/docs#Menu-Item-Nutrition-by-ID-Widget',
      },
      operationId: 'visualizeMenuItemNutritionByID',
      responses: {
        '200': {
          content: { 'text/html': { schema: resolver(type('string')) } },
          description: 'Success',
          headers: {},
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary: 'Menu Item Nutrition by ID Widget',
      tags: ['menu items'],
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    validator(
      'query',
      type({
        'defaultCss?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    validator('header', type({ 'accept?': "'application/json' | 'text/html' | 'media/*'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/food/menuItems/:id/nutritionWidget.png',
    describeRoute({
      deprecated: false,
      description: "Visualize a menu item's nutritional information as HTML including CSS.",
      externalDocs: {
        description: 'Read entire docs',
        url: 'https://spoonacular.com/food-api/docs#Menu-Item-Nutrition-by-ID-Image',
      },
      operationId: 'menuItemNutritionByIDImage',
      responses: {
        '200': {
          content: { 'image/png': { schema: resolver(type({})) } },
          description: 'Success',
          headers: {},
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary: 'Menu Item Nutrition by ID Image',
      tags: ['menu items'],
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/food/products/classify',
    describeRoute({
      deprecated: false,
      description:
        'This endpoint allows you to match a packaged food to a basic category, e.g. a specific brand of milk to the category milk.',
      externalDocs: {
        description: 'Read entire docs',
        url: 'https://spoonacular.com/food-api/docs#Classify-Grocery-Product',
      },
      operationId: 'classifyGroceryProduct',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: {
                    breadcrumbs: ['2 percent milk', 'milk', 'drink', 'ingredient'],
                    category: '2 percent milk',
                    cleanTitle: 'Kroger Vitamin A & D Reduced Fat 2% Milk',
                    image: 'https://spoonacular.com/cdn/ingredients_100x100/milk.png',
                    usdaCode: 1174,
                  },
                },
              },
              schema: resolver(
                type({
                  breadcrumbs: 'string[]',
                  category: type('string').narrow(
                    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                  ),
                  cleanTitle: type('string').narrow(
                    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                  ),
                  image: type('string').narrow(
                    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                  ),
                  usdaCode: 'number.integer',
                }).describe(''),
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
      summary: 'Classify Grocery Product',
      tags: ['products'],
    }),
    validator('query', type({ 'locale?': "'en_US' | 'en_GB'" })),
    validator(
      'json',
      type({
        plu_code: 'string',
        title: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        upc: 'string',
      }).describe(''),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/food/products/classifyBatch',
    describeRoute({
      deprecated: false,
      description: 'Provide a set of product jsons, get back classified products.',
      externalDocs: {
        description: 'Read entire docs',
        url: 'https://spoonacular.com/food-api/docs#Classify-Grocery-Product-Bulk',
      },
      operationId: 'classifyGroceryProductBulk',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: [
                    {
                      breadcrumbs: ['2 percent milk', 'milk', 'drink', 'ingredient'],
                      category: '2 percent milk',
                      cleanTitle: 'Kroger Vitamin A & D Reduced Fat 2% Milk',
                      image: 'https://spoonacular.com/cdn/ingredients_100x100/milk.png',
                      usdaCode: 1174,
                    },
                  ],
                },
              },
              schema: resolver(
                type(
                  type(
                    type({
                      breadcrumbs: 'string[]',
                      category: type('string').narrow(
                        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                      ),
                      cleanTitle: type('string').narrow(
                        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                      ),
                      image: type('string').narrow(
                        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                      ),
                      usdaCode: 'number.integer',
                    }),
                  ).array(),
                )
                  .and(type('unknown[] >= 0'))
                  .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
                  .describe(''),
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
      summary: 'Classify Grocery Product Bulk',
      tags: ['products'],
    }),
    validator('query', type({ 'locale?': 'string' })),
    validator(
      'json',
      type(
        type(
          type({
            plu_code: 'string',
            title: type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
            upc: 'string',
          }),
        ).array(),
      )
        .and(type('unknown[] >= 0'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
        .describe(''),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/food/products/search',
    describeRoute({
      deprecated: false,
      description: 'Search packaged food products, such as frozen pizza or Greek yogurt.',
      externalDocs: {
        description: 'Read entire docs',
        url: 'https://spoonacular.com/food-api/docs#Search-Grocery-Products',
      },
      operationId: 'searchGroceryProducts',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: {
                    number: 2,
                    offset: 0,
                    products: [
                      {
                        id: 192386,
                        imageType: 'jpg',
                        title: 'Pizza Buddy: Frozen Pizza Dough, 16 Oz',
                      },
                      { id: 27693, imageType: 'jpg', title: 'Uno Pizza' },
                    ],
                    totalProducts: 1258,
                    type: 'product',
                  },
                },
              },
              schema: resolver(
                type({
                  number: 'number.integer',
                  offset: 'number.integer',
                  products: type(
                    type(
                      type({
                        id: 'number.integer',
                        imageType: type('string').narrow(
                          (data, ctx) =>
                            [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                        ),
                        title: type('string').narrow(
                          (data, ctx) =>
                            [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                        ),
                      }),
                    ).array(),
                  )
                    .and(type('unknown[] >= 0'))
                    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
                  totalProducts: 'number.integer',
                  type: type('string').narrow(
                    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                  ),
                }).describe(''),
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
      summary: 'Search Grocery Products',
      tags: ['products'],
    }),
    validator(
      'query',
      type({
        'query?': 'string',
        'minCalories?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'maxCalories?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'minCarbs?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'maxCarbs?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'minProtein?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'maxProtein?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'minFat?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'maxFat?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'addProductInformation?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .to('false | true'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 900'),
        'number?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/food/products/suggest',
    describeRoute({
      deprecated: false,
      description:
        'Generate suggestions for grocery products based on a (partial) query. The matches will be found by looking in the title only.',
      externalDocs: {
        description: 'Read entire docs',
        url: 'https://spoonacular.com/food-api/docs#Autocomplete-Product-Search',
      },
      operationId: 'autocompleteProductSearch',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: {
                    results: [
                      {
                        id: 208698,
                        title: 'buddig premium deli chicken breast - rotisserie flavored',
                      },
                      { id: 41291, title: 'tyson all natural chicken breasts tenderloins' },
                    ],
                  },
                },
              },
              schema: resolver(
                type({
                  results: type(
                    type(
                      type({
                        id: 'number.integer',
                        title: type('string').narrow(
                          (data, ctx) =>
                            [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                        ),
                      }),
                    ).array(),
                  )
                    .and(type('unknown[] >= 0'))
                    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
                }).describe(''),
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
      summary: 'Autocomplete Product Search',
      tags: ['products'],
    }),
    validator(
      'query',
      type({
        query: 'string',
        'number?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 25'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/food/products/upc/:upc',
    describeRoute({
      deprecated: false,
      description: 'Get information about a packaged food using its UPC.',
      externalDocs: {
        description: 'Read entire docs',
        url: 'https://spoonacular.com/food-api/docs#Search-Grocery-Products-by-UPC',
      },
      operationId: 'searchGroceryProductsByUPC',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: {
                    badges: [
                      'egg_free',
                      'wheat_free',
                      'grain_free',
                      'peanut_free',
                      'primal',
                      'vegetarian',
                      'nut_free',
                      'vegan',
                      'pescetarian',
                      'dairy_free',
                      'paleo',
                      'gluten_free',
                    ],
                    breadcrumbs: ['flour'],
                    generatedText:
                      'Swan Flour: This product is an awesome fit if you are searching for a healthy flour. This product has 1 ingredient (in our experience: the fewer ingredients, the better!) This product contains no ingredients that some research suggests you should avoid. One serving of this product provides 30 calories, 0g grams of fat, 0g grams of protein, and 8g grams of carbs.',
                    id: 30004,
                    imageType: 'jpg',
                    importantBadges: ['gluten_free', 'paleo', 'primal', 'wheat_free', 'grain_free'],
                    ingredientCount: 1,
                    ingredientList: 'Potato Starch',
                    ingredients: [
                      { description: null, name: '', safety_level: null },
                      { description: null, name: 'starch', safety_level: null },
                      { description: null, name: 'potato starch', safety_level: null },
                    ],
                    likes: 0,
                    nutrition: {
                      caloricBreakdown: {
                        percentCarbs: 57.78,
                        percentFat: 20,
                        percentProtein: 22.22,
                      },
                      nutrients: [
                        { amount: 0, name: 'Fat', percentOfDailyNeeds: 0, unit: 'g' },
                        { amount: 0, name: 'Protein', percentOfDailyNeeds: 0, unit: 'g' },
                        { amount: 30, name: 'Calories', percentOfDailyNeeds: 10, unit: 'cal' },
                        { amount: 8, name: 'Carbohydrates', percentOfDailyNeeds: 9.45, unit: 'g' },
                      ],
                    },
                    price: 0,
                    servings: { number: 34, size: 1, unit: 'tbsp' },
                    spoonacularScore: 99,
                    title: 'Swan Flour',
                  },
                },
              },
              schema: resolver(
                type({
                  badges: 'string[]',
                  breadcrumbs: 'string[]',
                  generatedText: type('string').narrow(
                    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                  ),
                  id: 'number.integer',
                  imageType: type('string').narrow(
                    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                  ),
                  importantBadges: 'string[]',
                  'ingredientCount?': 'number.integer',
                  ingredientList: type('string').narrow(
                    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                  ),
                  ingredients: type(
                    type(
                      type({
                        'description?': 'unknown',
                        name: 'string',
                        'safety_level?': 'unknown',
                      }),
                    ).array(),
                  )
                    .and(type('unknown[] >= 0'))
                    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
                  likes: 'number',
                  nutrition: type({
                    caloricBreakdown: type({
                      percentCarbs: 'number',
                      percentFat: 'number',
                      percentProtein: 'number',
                    }),
                    nutrients: type(
                      type(
                        type({
                          amount: 'number',
                          name: type('string').narrow(
                            (data, ctx) =>
                              [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                          ),
                          percentOfDailyNeeds: 'number',
                          unit: type('string').narrow(
                            (data, ctx) =>
                              [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                          ),
                        }),
                      ).array(),
                    )
                      .and(type('unknown[] >= 0'))
                      .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
                  }),
                  price: 'number',
                  servings: type({
                    number: 'number',
                    size: 'number',
                    unit: type('string').narrow(
                      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                    ),
                  }),
                  spoonacularScore: 'number',
                  title: type('string').narrow(
                    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                  ),
                }).describe(''),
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
      summary: 'Search Grocery Products by UPC',
      tags: ['products'],
    }),
    validator(
      'param',
      type({
        upc: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/food/products/upc/:upc/comparable',
    describeRoute({
      deprecated: false,
      description: 'Find comparable products to the given one.',
      externalDocs: {
        description: 'Read entire docs',
        url: 'https://spoonacular.com/food-api/docs#Get-Comparable-Products',
      },
      operationId: 'getComparableProducts',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: {
                    comparableProducts: {
                      calories: [],
                      likes: [],
                      price: [],
                      protein: [
                        {
                          difference: 3,
                          id: 11797,
                          image: 'https://webknox.com/productImages/11797.jpg',
                          title: 'Casa Visco Capers',
                        },
                        {
                          difference: 1,
                          id: 90962,
                          image: 'https://webknox.com/productImages/90962.jpg',
                          title: 'Colavita Capers',
                        },
                        {
                          difference: 1,
                          id: 88139,
                          image: 'https://webknox.com/productImages/88139.jpg',
                          title: 'Mezzetta Capers',
                        },
                        {
                          difference: 1,
                          id: 152832,
                          image: 'https://webknox.com/productImages/152832.jpg',
                          title: 'Victoria Imported Capers',
                        },
                      ],
                      spoonacularScore: [
                        {
                          difference: 7,
                          id: 125354,
                          image: 'https://webknox.com/productImages/125354.jpg',
                          title: 'DeLallo Capers',
                        },
                        {
                          difference: 7,
                          id: 118361,
                          image: 'https://webknox.com/productImages/118361.jpg',
                          title: 'Haddon House Non Pareil Capers',
                        },
                        {
                          difference: 7,
                          id: 113686,
                          image: 'https://webknox.com/productImages/113686.jpg',
                          title: 'Dell Alpe Capers',
                        },
                        {
                          difference: 7,
                          id: 112078,
                          image: 'https://webknox.com/productImages/112078.jpg',
                          title: 'Paesana Imported Capers',
                        },
                      ],
                      sugar: [],
                    },
                  },
                },
              },
              schema: resolver(
                type({
                  comparableProducts: type({
                    calories: type(type({})).array(),
                    likes: type(type({})).array(),
                    price: type(type({})).array(),
                    protein: type(
                      type(
                        type({
                          difference: 'number',
                          id: 'number.integer',
                          image: type('string').narrow(
                            (data, ctx) =>
                              [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                          ),
                          title: type('string').narrow(
                            (data, ctx) =>
                              [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                          ),
                        }),
                      ).array(),
                    )
                      .and(type('unknown[] >= 0'))
                      .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
                    spoonacularScore: type(
                      type(
                        type({
                          difference: 'number',
                          id: 'number.integer',
                          image: type('string').narrow(
                            (data, ctx) =>
                              [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                          ),
                          title: type('string').narrow(
                            (data, ctx) =>
                              [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                          ),
                        }),
                      ).array(),
                    )
                      .and(type('unknown[] >= 0'))
                      .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
                    sugar: type(type({})).array(),
                  }),
                }).describe(''),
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
      summary: 'Get Comparable Products',
      tags: ['products'],
    }),
    validator(
      'param',
      type({
        upc: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/food/products/:id',
    describeRoute({
      deprecated: false,
      description:
        'Use a product id to get full information about a product, such as ingredients, nutrition, etc. The nutritional information is per serving.',
      externalDocs: {
        description: 'Read entire docs',
        url: 'https://spoonacular.com/food-api/docs#Get-Product-Information',
      },
      operationId: 'getProductInformation',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: {
                    aisle: 'Sweet Snacks',
                    badges: [
                      'msg_free',
                      'no_artificial_colors',
                      'no_artificial_flavors',
                      'no_artificial_ingredients',
                      'gluten_free',
                    ],
                    breadcrumbs: ['bars'],
                    generatedText: null,
                    id: 22347,
                    imageType: 'jpg',
                    importantBadges: [
                      'no_artificial_flavors',
                      'no_artificial_colors',
                      'no_artificial_ingredients',
                      'gluten_free',
                      'msg_free',
                    ],
                    ingredientCount: 32,
                    ingredientList:
                      'Snickers Brand Almond Bar: Milk Chocolate (Sugar, Cocoa Butter, Chocolate, Skim Milk, Lactose, Milkfat, Soy Lecithin, Artificial Flavor), Corn Syrup, Almonds, Sugar, Milkfat, Skim Milk, Less than 2% - Lactose, Salt, Hydrogenated Palm Kernel Oil and/or Palm Oil, Egg Whites, Chocolate, Artificial Flavor. Snickers Brand: Milk Chocolate (Sugar, Cocoa Butter, Chocolate, Skim Milk, Lactose, Milkfat, Soy Lecithin, Artificial Flavor), Peanuts, Corn Syrup, Sugar, Milkfat, Skim Milk, Partially Hydrogenated Soybean Oil, Lactose, Salt, Egg Whites, Chocolate, Artificial Flavor. Snickers Brand Peanut Butter Squared Bars: Milk Chocolate (Sugar, Cocoa Butter, Chocolate, Skim Milk, Lactose, Milkfat, Soy Lecithin, Artificial Flavor), Peanut Butter (Peanuts, Partially Hydrogenated Soybean Oil), Peanuts, Sugar, Corn Syrup, Vegetable Oil (Hydrogenated Palm Kernel Oil, Palm Oil, Rapeseed Oil and Cottonseed Oil and/or Partially Hydrogenated Palm Kernel Oil), Lactose, Corn Syrup Solids, Invert Sugar, Less than 2% - Glycerin, Dextrose, Skim Milk, Salt, Calcium Carbonate, Partially Hydrogenated Soybean Oil, Egg Whites, Artificial Flavor, TBHQ to Maintain Freshness',
                    ingredients: [
                      { description: null, name: 'emulsifier', safety_level: null },
                      { description: null, name: 'added sugar', safety_level: null },
                      { description: null, name: 'sweetener', safety_level: null },
                      { description: null, name: 'cooking fat', safety_level: null },
                      { description: null, name: 'cooking oil', safety_level: null },
                      { description: null, name: 'lecithin', safety_level: null },
                      { description: null, name: 'yeast', safety_level: null },
                      { description: null, name: 'menu item type', safety_level: null },
                      { description: null, name: 'nuts', safety_level: null },
                      {
                        description: null,
                        name: 'partially hydrogenated vegetable oil',
                        safety_level: 'low',
                      },
                      {
                        description:
                          'Unlike partially hydrogenated oils, fully hydrogenated oils do not contain trans fat and thus are currently considered safer.',
                        name: 'hydrogenated vegetable oil',
                        safety_level: 'high',
                      },
                      { description: null, name: 'calcium', safety_level: null },
                      { description: null, name: 'nut butter', safety_level: null },
                      { description: null, name: 'legumes', safety_level: null },
                      { description: null, name: 'refined sweetener', safety_level: null },
                      { description: null, name: 'non food item', safety_level: null },
                      { description: null, name: 'tree nuts', safety_level: null },
                      { description: null, name: 'chocolate', safety_level: null },
                      { description: null, name: 'sugar', safety_level: null },
                      { description: null, name: 'snack', safety_level: null },
                      { description: null, name: 'corn syrup', safety_level: null },
                      { description: null, name: 'drink', safety_level: null },
                      { description: null, name: 'milk', safety_level: null },
                      { description: null, name: 'spread', safety_level: null },
                      { description: null, name: 'vegetable oil', safety_level: null },
                      { description: null, name: 'yeast nutrient', safety_level: null },
                      { description: null, name: 'palm kernel oil', safety_level: null },
                      { description: null, name: 'artificial ingredient', safety_level: null },
                      { description: null, name: 'stabilizer', safety_level: null },
                      { description: null, name: 'additive', safety_level: null },
                      { description: null, name: 'nutrient', safety_level: null },
                      { description: null, name: 'soybean oil', safety_level: null },
                      { description: null, name: 'supplement', safety_level: null },
                      { description: null, name: 'mineral', safety_level: null },
                      { description: null, name: 'artificial flavor', safety_level: 'medium' },
                      { description: null, name: 'skim milk', safety_level: null },
                      { description: null, name: 'peanuts', safety_level: null },
                      { description: null, name: 'corn syrup solids', safety_level: 'medium' },
                      {
                        description:
                          'Unlike partially hydrogenated oils, fully hydrogenated oils do not contain trans fat and thus are currently considered safer.',
                        name: 'hydrogenated palm kernel oil',
                        safety_level: 'high',
                      },
                      { description: null, name: 'cottonseed oil', safety_level: null },
                      { description: null, name: 'milkfat', safety_level: 'high' },
                      { description: null, name: 'lactose', safety_level: null },
                      { description: null, name: 'corn syrup', safety_level: null },
                      { description: null, name: 'cocoa butter', safety_level: 'high' },
                      { description: null, name: 'tbhq to maintain freshness', safety_level: null },
                      { description: null, name: 'peanut butter', safety_level: null },
                      { description: null, name: 'egg whites', safety_level: null },
                      { description: null, name: 'sugar', safety_level: null },
                      { description: null, name: 'milk chocolate', safety_level: null },
                      { description: null, name: 'palm oil', safety_level: null },
                      { description: null, name: 'artificial flavor', safety_level: null },
                      { description: null, name: 'salt', safety_level: null },
                      { description: null, name: 'almonds', safety_level: null },
                      {
                        description: null,
                        name: 'skim milk less than 2% - lactose',
                        safety_level: null,
                      },
                      { description: null, name: 'vegetable oil', safety_level: null },
                      { description: null, name: 'less than 2% - glycerin', safety_level: null },
                      { description: null, name: 'dextrose', safety_level: 'high' },
                      {
                        description:
                          'Soy lecithin is not a concern for most people allergic to soy.',
                        name: 'soy lecithin',
                        safety_level: 'high',
                      },
                      { description: null, name: 'invert sugar', safety_level: 'high' },
                      { description: null, name: 'chocolate', safety_level: null },
                      { description: null, name: 'rapeseed oil', safety_level: null },
                      {
                        description: null,
                        name: 'partially hydrogenated soybean oil',
                        safety_level: 'low',
                      },
                      { description: null, name: 'calcium carbonate', safety_level: 'high' },
                      {
                        description: null,
                        name: 'partially hydrogenated palm kernel oil',
                        safety_level: 'low',
                      },
                      {
                        description: null,
                        name: 'artificial flavor.snickers brand',
                        safety_level: null,
                      },
                      { description: null, name: 'snickers brand almond bar', safety_level: null },
                    ],
                    likes: 0,
                    nutrition: {
                      caloricBreakdown: {
                        percentCarbs: 57.78,
                        percentFat: 20,
                        percentProtein: 22.22,
                      },
                      nutrients: [
                        { amount: 4, name: 'Fat', percentOfDailyNeeds: 6.15, unit: 'g' },
                        { amount: 10, name: 'Protein', percentOfDailyNeeds: 20, unit: 'g' },
                        { amount: 200, name: 'Calories', percentOfDailyNeeds: 10, unit: 'cal' },
                        { amount: 26, name: 'Carbohydrates', percentOfDailyNeeds: 9.45, unit: 'g' },
                      ],
                    },
                    price: 324,
                    servings: { number: 8, size: 4, unit: 'pieces' },
                    spoonacularScore: 0,
                    title: 'SNICKERS Minis Size Chocolate Candy Bars Variety Mix 10.5-oz. Bag',
                  },
                },
              },
              schema: resolver(
                type({
                  aisle: type('string').narrow(
                    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                  ),
                  badges: 'string[]',
                  breadcrumbs: 'string[]',
                  'generatedText?': 'unknown',
                  id: 'number.integer',
                  imageType: type('string').narrow(
                    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                  ),
                  importantBadges: 'string[]',
                  ingredientCount: 'number.integer',
                  ingredientList: type('string').narrow(
                    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                  ),
                  ingredients: type(
                    type(
                      type({
                        'description?': 'unknown',
                        name: type('string').narrow(
                          (data, ctx) =>
                            [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                        ),
                        'safety_level?': 'unknown',
                      }),
                    ).array(),
                  ).and(type('unknown[] >= 0')),
                  likes: 'number',
                  nutrition: type({
                    caloricBreakdown: type({
                      percentCarbs: 'number',
                      percentFat: 'number',
                      percentProtein: 'number',
                    }),
                    nutrients: type(
                      type(
                        type({
                          amount: 'number',
                          name: type('string').narrow(
                            (data, ctx) =>
                              [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                          ),
                          percentOfDailyNeeds: 'number',
                          unit: type('string').narrow(
                            (data, ctx) =>
                              [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                          ),
                        }),
                      ).array(),
                    )
                      .and(type('unknown[] >= 0'))
                      .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
                  }),
                  price: 'number',
                  servings: type({
                    number: 'number',
                    size: 'number',
                    unit: type('string').narrow(
                      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                    ),
                  }),
                  spoonacularScore: 'number',
                  title: type('string').narrow(
                    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                  ),
                }).describe(''),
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
      summary: 'Get Product Information',
      tags: ['products'],
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/food/products/:id/nutritionLabel',
    describeRoute({
      deprecated: false,
      description: "Get a product's nutrition label as an HTML widget.",
      externalDocs: {
        description: 'Read entire docs',
        url: 'https://spoonacular.com/food-api/docs#Product-Nutrition-Label-Widget',
      },
      operationId: 'productNutritionLabelWidget',
      responses: {
        '200': {
          content: { 'text/html': { schema: resolver(type('string')) } },
          description: 'Success',
          headers: {},
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary: 'Product Nutrition Label Widget',
      tags: ['products'],
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    validator(
      'query',
      type({
        'defaultCss?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'showOptionalNutrients?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'showZeroValues?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'showIngredients?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/food/products/:id/nutritionLabel.png',
    describeRoute({
      deprecated: false,
      description: "Get a product's nutrition label as an image.",
      externalDocs: {
        description: 'Read entire docs',
        url: 'https://spoonacular.com/food-api/docs#Product-Nutrition-Label-Image',
      },
      operationId: 'productNutritionLabelImage',
      responses: {
        '200': {
          content: { 'image/png': { schema: resolver(type({})) } },
          description: 'Success',
          headers: {},
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary: 'Product Nutrition Label Image',
      tags: ['products'],
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    validator(
      'query',
      type({
        'showOptionalNutrients?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'showZeroValues?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'showIngredients?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/food/products/:id/nutritionWidget',
    describeRoute({
      deprecated: false,
      description: "Visualize a product's nutritional information as HTML including CSS.",
      externalDocs: {
        description: 'Read entire docs',
        url: 'https://spoonacular.com/food-api/docs#Product-Nutrition-by-ID-Widget',
      },
      operationId: 'visualizeProductNutritionByID',
      responses: {
        '200': {
          content: {
            'text/html': {
              examples: { 'example-1': { value: 'string' } },
              schema: resolver(type('string')),
            },
          },
          description: 'Success',
          headers: {},
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary: 'Product Nutrition by ID Widget',
      tags: ['products'],
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    validator(
      'query',
      type({
        'defaultCss?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    validator('header', type({ 'accept?': "'application/json' | 'text/html' | 'media/*'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/food/products/:id/nutritionWidget.png',
    describeRoute({
      deprecated: false,
      description: "Visualize a product's nutritional information as an image.",
      externalDocs: {
        description: 'Read entire docs',
        url: 'https://spoonacular.com/food-api/docs#Product-Nutrition-by-ID-Image',
      },
      operationId: 'productNutritionByIDImage',
      responses: {
        '200': {
          content: { 'image/png': { schema: resolver(type({})) } },
          description: 'Success',
          headers: {},
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary: 'Product Nutrition by ID Image',
      tags: ['products'],
    }),
    validator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/food/restaurants/search',
    describeRoute({
      deprecated: false,
      description:
        'Search through thousands of restaurants (in North America) by location, cuisine, budget, and more.',
      externalDocs: {
        description: 'Read entire docs',
        url: 'https://spoonacular.com/food-api/docs#Search-Restaurants',
      },
      operationId: 'searchRestaurants',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'restaurants?': type(
                    type({
                      '_id?': 'string',
                      'address?': type({
                        'city?': 'string',
                        'country?': 'string',
                        'lat?': 'number',
                        'latitude?': 'number',
                        'lon?': 'number',
                        'longitude?': 'number',
                        'state?': 'string',
                        'street_addr?': 'string',
                        'street_addr_2?': 'string',
                        'zipcode?': 'string',
                      }),
                      'aggregated_rating_count?': 'number.integer',
                      'cuisines?': 'string[]',
                      'delivery_enabled?': 'boolean',
                      'description?': 'string',
                      'dollar_signs?': 'number.integer',
                      'food_photos?': 'string[]',
                      'is_open?': 'boolean',
                      'local_hours?': type({
                        'delivery?': type({
                          'Friday?': 'string',
                          'Monday?': 'string',
                          'Saturday?': 'string',
                          'Sunday?': 'string',
                          'Thursday?': 'string',
                          'Tuesday?': 'string',
                          'Wednesday?': 'string',
                        }),
                        'dine_in?': type({
                          'Friday?': 'string',
                          'Monday?': 'string',
                          'Saturday?': 'string',
                          'Sunday?': 'string',
                          'Thursday?': 'string',
                          'Tuesday?': 'string',
                          'Wednesday?': 'string',
                        }),
                        'operational?': type({
                          'Friday?': 'string',
                          'Monday?': 'string',
                          'Saturday?': 'string',
                          'Sunday?': 'string',
                          'Thursday?': 'string',
                          'Tuesday?': 'string',
                          'Wednesday?': 'string',
                        }),
                        'pickup?': type({
                          'Friday?': 'string',
                          'Monday?': 'string',
                          'Saturday?': 'string',
                          'Sunday?': 'string',
                          'Thursday?': 'string',
                          'Tuesday?': 'string',
                          'Wednesday?': 'string',
                        }),
                      }),
                      'logo_photos?': 'string[]',
                      'miles?': 'number',
                      'name?': 'string',
                      'offers_first_party_delivery?': 'boolean',
                      'offers_third_party_delivery?': 'boolean',
                      'phone_number?': 'number.integer',
                      'pickup_enabled?': 'boolean',
                      'store_photos?': type(type({})).array(),
                      'type?': 'string',
                      'weighted_rating_value?': 'number',
                    }),
                  ).array(),
                }),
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
      summary: 'Search Restaurants',
    }),
    validator(
      'query',
      type({
        'query?': 'string',
        'lat?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'lng?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'distance?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'budget?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'cuisine?': 'string',
        'min-rating?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'is-open?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'sort?': 'string',
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/food/search',
    describeRoute({
      deprecated: false,
      description:
        'Search all food content with one call. That includes recipes, grocery products, menu items, simple foods (ingredients), and food videos.',
      externalDocs: {
        description: 'Read entire docs',
        url: 'https://spoonacular.com/food-api/docs#Search-All-Food',
      },
      operationId: 'searchAllFood',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: {
                    limit: 2,
                    offset: 0,
                    query: 'apple',
                    searchResults: [
                      {
                        name: 'Recipes',
                        results: [
                          {
                            content:
                              'Apple Cake might be just the dessert you are searching for...',
                            id: '632485',
                            image: 'https://spoonacular.com/recipeImages/632485-312x231.jpg',
                            link: 'https://spoonacular.com/recipes/apple-cake-632485',
                            name: 'Apple Cake',
                            relevance: 10000,
                            type: 'HTML',
                          },
                          {
                            content:
                              'Apple Crumble might be just the dessert you are searching for...',
                            id: '632522',
                            image: 'https://spoonacular.com/recipeImages/632522-312x231.jpg',
                            link: 'https://spoonacular.com/recipes/apple-crumble-632522',
                            name: 'Apple Crumble',
                            relevance: 9999,
                            type: 'HTML',
                          },
                        ],
                        totalResults: 167,
                      },
                      {
                        name: 'Products',
                        results: [
                          {
                            content: null,
                            id: '5487',
                            image: 'https://spoonacular.com/productImages/469604-312x231.jpg',
                            link: 'https://spoonacular.com/products/pleasant-valley-apple-wine-469604',
                            name: 'Pleasant Valley Apple Wine',
                            relevance: 10000,
                            type: 'HTML',
                          },
                          {
                            content: null,
                            id: '428573',
                            image: 'https://spoonacular.com/productImages/428573-312x231.jpg',
                            link: 'https://spoonacular.com/products/nv-georgetown-vineyards-apple-wine-428573',
                            name: 'NV Georgetown Vineyards Apple Wine',
                            relevance: 9999,
                            type: 'HTML',
                          },
                        ],
                        totalResults: 3219,
                      },
                      {
                        name: 'Menu Items',
                        results: [
                          {
                            content: null,
                            id: '334550',
                            image: null,
                            link: 'https://spoonacular.com/menu-items/old-chicago-applewood-spiced-bbq-chicken-pizza-chicago-thick-12-inch--334550',
                            name: 'Old Chicago Applewood Spiced BBQ Chicken Pizza, Chicago Thick, 12 Inch (Slice)',
                            relevance: 10000,
                            type: 'HTML',
                          },
                          {
                            content: null,
                            id: '422013',
                            image: null,
                            link: 'https://spoonacular.com/menu-items/huddle-house-apple-cobbler-a-la-mode-422013',
                            name: 'Huddle House Apple Cobbler a la mode',
                            relevance: 9999,
                            type: 'HTML',
                          },
                        ],
                        totalResults: 2410,
                      },
                      {
                        name: 'Articles',
                        results: [
                          {
                            content: null,
                            id: '578',
                            image:
                              'https://spoonacular.com/cdn/ingredients_100x100/braeburn-apples.jpg',
                            link: 'https://spoonacular.com/academy/apples',
                            name: 'Apples',
                            relevance: 90.46,
                            type: 'HTML',
                          },
                          {
                            content: null,
                            id: '252',
                            image:
                              'https://spoonacular.com/cdn/ingredients_100x100/red-wine-vinegar.jpg',
                            link: 'https://spoonacular.com/academy/vinegar',
                            name: 'Vinegar',
                            relevance: 23.8,
                            type: 'HTML',
                          },
                        ],
                        totalResults: 28,
                      },
                      {
                        name: 'Videos',
                        results: [
                          {
                            content:
                              'FULL RECIPE HERE: https://tatyanaseverydayfood.com/recipe-items/pineapple-bundt-cake/...',
                            id: 'G0HENy59YkE',
                            image: 'https://i.ytimg.com/vi/G0HENy59YkE/hqdefault.jpg',
                            link: 'https://www.youtube.com/watch?v=G0HENy59YkE',
                            name: 'Pineapple Bundt Cake',
                            relevance: 10000,
                            type: 'YOUTUBE_VIDEO',
                          },
                          {
                            content:
                              'RECIPE: Below in description.\nThese Pineapple Shrimp Tacos cook in 5 minutes and assembly is a breeze...',
                            id: 'xEENgO5Z5To',
                            image: 'https://i.ytimg.com/vi/xEENgO5Z5To/mqdefault.jpg',
                            link: null,
                            name: 'Pineapple Shrimp Tacos',
                            relevance: 9999,
                            type: 'YOUTUBE_VIDEO',
                          },
                        ],
                        totalResults: 2,
                      },
                      {
                        name: 'Simple Foods',
                        results: [
                          {
                            content: null,
                            id: '78541',
                            image: 'apple.jpg',
                            link: null,
                            name: 'apple',
                            relevance: 10000,
                            type: 'HTML',
                          },
                          {
                            content: null,
                            id: '8782',
                            image: 'applesauce.png',
                            link: null,
                            name: 'applesauce',
                            relevance: 9999,
                            type: 'HTML',
                          },
                        ],
                        totalResults: 2,
                      },
                    ],
                    totalResults: 5826,
                  },
                },
              },
              schema: resolver(
                type({
                  limit: 'number.integer',
                  offset: 'number.integer',
                  query: type('string').narrow(
                    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                  ),
                  searchResults: type(
                    type(
                      type({
                        name: type('string').narrow(
                          (data, ctx) =>
                            [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                        ),
                        'results?': type(
                          type(
                            type({
                              content: type(
                                type('string').narrow(
                                  (data, ctx) =>
                                    [...data].length >= 0 || ctx.mustBe('at least 0 characters'),
                                ),
                              ).or('null'),
                              id: 'string',
                              image: type(
                                type('string').narrow(
                                  (data, ctx) =>
                                    [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                                ),
                              ).or('null'),
                              link: type(
                                type('string').narrow(
                                  (data, ctx) =>
                                    [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                                ),
                              ).or('null'),
                              name: type('string').narrow(
                                (data, ctx) =>
                                  [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                              ),
                              relevance: 'number',
                              type: type('string').narrow(
                                (data, ctx) =>
                                  [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                              ),
                            }),
                          ).array(),
                        )
                          .and(type('unknown[] >= 0'))
                          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
                        totalResults: 'number.integer',
                      }),
                    ).array(),
                  )
                    .and(type('unknown[] >= 0'))
                    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
                  totalResults: 'number.integer',
                }).describe(''),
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
      summary: 'Search All Food',
      tags: ['misc'],
    }),
    validator(
      'query',
      type({
        query: 'string',
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 900'),
        'number?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/food/site/search',
    describeRoute({
      deprecated: false,
      description:
        "Search spoonacular's site content. You'll be able to find everything that you could also find using the search suggestions on spoonacular.com. This is a suggest API so you can send partial strings as queries.",
      externalDocs: {
        description: 'Read entire docs',
        url: 'https://spoonacular.com/food-api/docs#Search-Site-Content',
      },
      operationId: 'searchSiteContent',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: {
                    Articles: [
                      {
                        dataPoints: [],
                        image:
                          'https://spoonacular.com/application/frontend/images/academy/vietnamese-cuisine.jpg',
                        link: 'https://spoonacular.com/academy/vietnamese',
                        name: 'Traditional Vietnamese Recipes',
                      },
                      {
                        dataPoints: [],
                        image:
                          'https://spoonacular.com/application/frontend/images/academy/thai-cuisine.jpg',
                        link: 'https://spoonacular.com/academy/thai',
                        name: 'Authentic Thai Recipes',
                      },
                      {
                        dataPoints: [],
                        image:
                          'https://spoonacular.com/application/frontend/images/academy/korean-food.jpg',
                        link: 'https://spoonacular.com/academy/korean',
                        name: 'Typical Korean Recipes',
                      },
                    ],
                    'Grocery Products': [
                      {
                        dataPoints: [
                          { key: 'Calories', value: '30 Calories' },
                          { key: 'Protein', value: '2g Protein' },
                          { key: 'Fat', value: '0.0g Total Fat' },
                          { key: 'Carbs', value: '6g Carbs' },
                        ],
                        image: 'https://spoonacular.com/productImages/218909-312x231.jpg',
                        link: 'https://spoonacular.com/products/vine-ripe-tomato-paste-218909',
                        name: 'Vine-ripe Tomato Paste',
                      },
                      {
                        dataPoints: [
                          { key: 'Calories', value: '30 Calories' },
                          { key: 'Protein', value: '2g Protein' },
                          { key: 'Fat', value: '0.0g Total Fat' },
                          { key: 'Carbs', value: '6g Carbs' },
                        ],
                        image: 'https://spoonacular.com/productImages/178883-312x231.jpg',
                        link: 'https://spoonacular.com/products/contadina-tomato-paste-178883',
                        name: 'Contadina Tomato Paste',
                      },
                      {
                        dataPoints: [
                          { key: 'Calories', value: '30 Calories' },
                          { key: 'Protein', value: '2g Protein' },
                          { key: 'Fat', value: '0.0g Total Fat' },
                          { key: 'Carbs', value: '6g Carbs' },
                        ],
                        image: 'https://spoonacular.com/productImages/137031-312x231.jpg',
                        link: 'https://spoonacular.com/products/cento-tomato-paste-137031',
                        name: 'Cento Tomato Paste',
                      },
                    ],
                    'Menu Items': [
                      {
                        dataPoints: [
                          { key: 'Calories', value: '230 Calories' },
                          { key: 'Protein', value: '1g Protein' },
                          { key: 'Fat', value: '15g Total Fat' },
                          { key: 'Carbs', value: '23g Carbs' },
                        ],
                        image: 'https://spoonacular.com/menuItemImages/stir-fry.jpg',
                        link: 'https://spoonacular.com/menu-items/thai-express-stir-fry-chilli-paste-401670',
                        name: 'Thai Express Stir-Fry, Chilli Paste',
                      },
                    ],
                    Recipes: [
                      {
                        dataPoints: [
                          { key: 'Cost', value: '$10.51 per serving' },
                          { key: 'Calories', value: '400 Calories' },
                          { key: 'Protein', value: '9g Protein' },
                          { key: 'Fat', value: '32g Total Fat' },
                          { key: 'Carbs', value: '26g Carbs' },
                        ],
                        image: 'https://webknox.com/recipeImages/224844-556x370.jpg',
                        link: 'https://spoonacular.com/recipes/chermoula-paste-224844',
                        name: 'Chermoula Paste',
                      },
                      {
                        dataPoints: [
                          { key: 'Cost', value: '$8.37 per serving' },
                          { key: 'Calories', value: '3560 Calories' },
                          { key: 'Protein', value: '119g Protein' },
                          { key: 'Fat', value: '319g Total Fat' },
                          { key: 'Carbs', value: '54g Carbs' },
                        ],
                        image: 'https://webknox.com/recipeImages/146847-556x370.jpg',
                        link: 'https://spoonacular.com/recipes/lulu-paste-146847',
                        name: 'Lulu Paste',
                      },
                      {
                        dataPoints: [
                          { key: 'Cost', value: '$6.68 per serving' },
                          { key: 'Calories', value: '990 Calories' },
                          { key: 'Protein', value: '53g Protein' },
                          { key: 'Fat', value: '86g Total Fat' },
                          { key: 'Carbs', value: '0.82g Carbs' },
                        ],
                        image: 'https://webknox.com/recipeImages/84670-556x370.jpg',
                        link: 'https://spoonacular.com/recipes/steak-paste-84670',
                        name: 'Steak Paste',
                      },
                    ],
                  },
                },
              },
              schema: resolver(
                type({
                  Articles: type(
                    type(
                      type({
                        'dataPoints?': type(type({})).array(),
                        image: type('string').narrow(
                          (data, ctx) =>
                            [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                        ),
                        link: type('string').narrow(
                          (data, ctx) =>
                            [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                        ),
                        name: type('string').narrow(
                          (data, ctx) =>
                            [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                        ),
                      }),
                    ).array(),
                  )
                    .and(type('unknown[] >= 0'))
                    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
                  'Grocery Products': type(
                    type(
                      type({
                        'dataPoints?': type(
                          type(
                            type({
                              key: type('string').narrow(
                                (data, ctx) =>
                                  [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                              ),
                              value: type('string').narrow(
                                (data, ctx) =>
                                  [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                              ),
                            }),
                          ).array(),
                        )
                          .and(type('unknown[] >= 0'))
                          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
                        image: type('string').narrow(
                          (data, ctx) =>
                            [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                        ),
                        link: type('string').narrow(
                          (data, ctx) =>
                            [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                        ),
                        name: type('string').narrow(
                          (data, ctx) =>
                            [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                        ),
                      }),
                    ).array(),
                  )
                    .and(type('unknown[] >= 0'))
                    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
                  'Menu Items': type(
                    type(
                      type({
                        'dataPoints?': type(
                          type(
                            type({
                              key: type('string').narrow(
                                (data, ctx) =>
                                  [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                              ),
                              value: type('string').narrow(
                                (data, ctx) =>
                                  [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                              ),
                            }),
                          ).array(),
                        )
                          .and(type('unknown[] >= 0'))
                          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
                        image: type('string').narrow(
                          (data, ctx) =>
                            [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                        ),
                        link: type('string').narrow(
                          (data, ctx) =>
                            [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                        ),
                        name: type('string').narrow(
                          (data, ctx) =>
                            [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                        ),
                      }),
                    ).array(),
                  )
                    .and(type('unknown[] >= 0'))
                    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
                  Recipes: type(
                    type(
                      type({
                        'dataPoints?': type(
                          type(
                            type({
                              key: type('string').narrow(
                                (data, ctx) =>
                                  [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                              ),
                              value: type('string').narrow(
                                (data, ctx) =>
                                  [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                              ),
                            }),
                          ).array(),
                        )
                          .and(type('unknown[] >= 0'))
                          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
                        image: type('string').narrow(
                          (data, ctx) =>
                            [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                        ),
                        link: type('string').narrow(
                          (data, ctx) =>
                            [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                        ),
                        name: type('string').narrow(
                          (data, ctx) =>
                            [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                        ),
                      }),
                    ).array(),
                  )
                    .and(type('unknown[] >= 0'))
                    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
                }).describe(''),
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
      summary: 'Search Site Content',
      tags: ['misc'],
    }),
    validator('query', type({ query: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/food/trivia/random',
    describeRoute({
      deprecated: false,
      description: 'Returns random food trivia.',
      externalDocs: {
        description: 'Read entire docs',
        url: 'https://spoonacular.com/food-api/docs#Random-Food-Trivia',
      },
      operationId: 'getRandomFoodTrivia',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: {
                    text: 'The red food-coloring carmine used in Skittles and other candies is made from boiled cochineal bugs, a type of beetle.',
                  },
                },
              },
              schema: resolver(
                type({
                  text: type('string').narrow(
                    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                  ),
                }).describe(''),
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
      summary: 'Random Food Trivia',
      tags: ['misc'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/food/videos/search',
    describeRoute({
      deprecated: false,
      description: 'Find recipe and other food related videos.',
      externalDocs: {
        description: 'Read entire docs',
        url: 'https://spoonacular.com/food-api/docs#Search-Food-Videos',
      },
      operationId: 'searchFoodVideos',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: {
                    totalResults: 172,
                    videos: [
                      {
                        length: 370,
                        rating: 0.985984219269103,
                        shortTitle: '8 One-Pot Pastas',
                        thumbnail: 'https://i.ytimg.com/vi/YTZGPCCB2FU/mqdefault.jpg',
                        title: '8 One-Pot Pastas',
                        views: 550467,
                        youTubeId: 'YTZGPCCB2FU',
                      },
                      {
                        length: 333,
                        rating: 1,
                        shortTitle: 'Macaroni salad',
                        thumbnail: 'https://i.ytimg.com/vi/81bn4p8H3Kg/mqdefault.jpg',
                        title:
                          'Macaroni salad - pasta salad recipes - healthy recipe channel - quick tasty recipe - cooking channel',
                        views: 307,
                        youTubeId: '81bn4p8H3Kg',
                      },
                    ],
                  },
                },
              },
              schema: resolver(
                type({
                  totalResults: 'number.integer',
                  videos: type(
                    type(
                      type({
                        length: 'number.integer',
                        rating: 'number',
                        shortTitle: type('string').narrow(
                          (data, ctx) =>
                            [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                        ),
                        thumbnail: type('string').narrow(
                          (data, ctx) =>
                            [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                        ),
                        title: type('string').narrow(
                          (data, ctx) =>
                            [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                        ),
                        views: 'number.integer',
                        youTubeId: type('string').narrow(
                          (data, ctx) =>
                            [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                        ),
                      }),
                    ).array(),
                  )
                    .and(type('unknown[] >= 0'))
                    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
                }).describe(''),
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
      summary: 'Search Food Videos',
      tags: ['misc'],
    }),
    validator(
      'query',
      type({
        'query?': 'string',
        'type?': 'string',
        'cuisine?': 'string',
        'diet?': 'string',
        'includeIngredients?': 'string',
        'excludeIngredients?': 'string',
        'minLength?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'maxLength?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 900'),
        'number?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/food/wine/description',
    describeRoute({
      deprecated: false,
      description:
        'Get a simple description of a certain wine, e.g. "malbec", "riesling", or "merlot".',
      externalDocs: {
        description: 'Read entire docs',
        url: 'https://spoonacular.com/food-api/docs#Wine-Description',
      },
      operationId: 'getWineDescription',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: {
                    wineDescription: 'Merlot is a dry red wine which is smooth and medium bodied.',
                  },
                },
              },
              schema: resolver(
                type({
                  wineDescription: type('string').narrow(
                    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                  ),
                }).describe(''),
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
      summary: 'Wine Description',
      tags: ['wine'],
    }),
    validator('query', type({ wine: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/food/wine/dishes',
    describeRoute({
      deprecated: false,
      description: 'Find a dish that goes well with a given wine.',
      externalDocs: {
        description: 'Read entire docs',
        url: 'https://spoonacular.com/food-api/docs#Dish-Pairing-for-Wine',
      },
      operationId: 'getDishPairingForWine',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: {
                    pairings: ['stew', 'steak', 'chili', 'burger'],
                    text: 'Malbec is a dry red wine which is bold and full bodied. It goes especially well with round steak, tri tip steak, steak, boneless pork chops, and pizza burger.',
                  },
                },
              },
              schema: resolver(
                type({
                  pairings: 'string[]',
                  text: type('string').narrow(
                    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                  ),
                }).describe(''),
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
      summary: 'Dish Pairing for Wine',
      tags: ['wine'],
    }),
    validator('query', type({ wine: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/food/wine/pairing',
    describeRoute({
      deprecated: false,
      description:
        'Find a wine that goes well with a food. Food can be a dish name ("steak"), an ingredient name ("salmon"), or a cuisine ("italian").',
      externalDocs: {
        description: 'Read entire docs',
        url: 'https://spoonacular.com/food-api/docs#Wine-Pairing',
      },
      operationId: 'getWinePairing',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: {
                    pairedWines: ['merlot', 'cabernet sauvignon', 'pinot noir'],
                    pairingText:
                      'Merlot, Cabernet Sauvignon, and Pinot Noir are my top picks for Steak. After all, beef and red wine are a classic combination. Generally, leaner steaks go well with light or medium-bodied reds, such as pinot noir or merlot, while fattier steaks can handle a bold red, such as cabernet sauvingnon. The Sterling Vineyards Merlot with a 5 out of 5 star rating seems like a good match. It costs about 29 dollars per bottle.',
                    productMatches: [
                      {
                        averageRating: 1,
                        description: null,
                        id: 428278,
                        imageUrl: 'https://spoonacular.com/productImages/428278-312x231.jpg',
                        link: 'https://www.amazon.com/2014-Sterling-Vineyards-Valley-Merlot/dp/B071FP8NPG?tag=spoonacular-20',
                        price: '$28.99',
                        ratingCount: 1,
                        score: 0.75,
                        title: 'Sterling Vineyards Merlot',
                      },
                    ],
                  },
                },
              },
              schema: resolver(
                type({
                  pairedWines: 'string[]',
                  pairingText: type('string').narrow(
                    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                  ),
                  productMatches: type(
                    type(
                      type({
                        averageRating: 'number',
                        'description?': 'unknown',
                        id: 'number.integer',
                        imageUrl: type('string').narrow(
                          (data, ctx) =>
                            [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                        ),
                        link: type('string').narrow(
                          (data, ctx) =>
                            [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                        ),
                        price: type('string').narrow(
                          (data, ctx) =>
                            [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                        ),
                        ratingCount: 'number.integer',
                        score: 'number',
                        title: type('string').narrow(
                          (data, ctx) =>
                            [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                        ),
                      }),
                    ).array(),
                  )
                    .and(type('unknown[] >= 0'))
                    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
                }).describe(''),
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
      summary: 'Wine Pairing',
      tags: ['wine'],
    }),
    validator(
      'query',
      type({
        food: 'string',
        'maxPrice?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/food/wine/recommendation',
    describeRoute({
      deprecated: false,
      description:
        'Get a specific wine recommendation (concrete product) for a given wine type, e.g. "merlot".',
      externalDocs: {
        description: 'Read entire docs',
        url: 'https://spoonacular.com/food-api/docs#Wine-Recommendation',
      },
      operationId: 'getWineRecommendation',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: {
                    recommendedWines: [
                      {
                        averageRating: 0.96,
                        description:
                          'Enticing and lively red color; beautifully aromatic with black cherry and ripe plum. On the palate a purity of blackcurrant, cedar and mint flavors blend together seamlessly. Soft and supple, this wine has a medium-bodied mouth-feel with plush tannins that integrate with the generous finish.Our favorite pairings for this wine include chicken parmesan, cedar-planked salmon over wild rice, and mushroom pizza.',
                        id: 447938,
                        imageUrl: 'https://spoonacular.com/productImages/447938-312x231.jpg',
                        link: 'https://click.linksynergy.com/deeplink?id=*QCiIS6t4gA&mid=2025&murl=https%3A%2F%2Fwww.wine.com%2Fproduct%2Frombauer-merlot-2008%2F116883',
                        price: '$25.59',
                        ratingCount: 5,
                        score: 0.8975,
                        title: 'Rombauer Merlot',
                      },
                      {
                        averageRating: 0.9,
                        description:
                          'A ripe and rounded Merlot with notes of plum, blackberry, and hint of spice.',
                        id: 430475,
                        imageUrl: 'https://spoonacular.com/productImages/430475-312x231.jpg',
                        link: 'https://www.amazon.com/Big-Kahuna-Merlot-Red-Wine/dp/B01F5XPTUW?tag=spoonacular-20',
                        price: '$6.99',
                        ratingCount: 4,
                        score: 0.823076923076923,
                        title: 'NV The Big Kahuna Merlot',
                      },
                    ],
                    totalFound: 21,
                  },
                },
              },
              schema: resolver(
                type({
                  recommendedWines: type(
                    type(
                      type({
                        averageRating: 'number',
                        description: type('string').narrow(
                          (data, ctx) =>
                            [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                        ),
                        id: 'number.integer',
                        imageUrl: type('string').narrow(
                          (data, ctx) =>
                            [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                        ),
                        link: type('string').narrow(
                          (data, ctx) =>
                            [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                        ),
                        price: type('string').narrow(
                          (data, ctx) =>
                            [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                        ),
                        ratingCount: 'number.integer',
                        score: 'number',
                        title: type('string').narrow(
                          (data, ctx) =>
                            [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                        ),
                      }),
                    ).array(),
                  )
                    .and(type('unknown[] >= 0'))
                    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
                  totalFound: 'number.integer',
                }).describe(''),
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
      summary: 'Wine Recommendation',
      tags: ['wine'],
    }),
    validator(
      'query',
      type({
        wine: 'string',
        'maxPrice?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'minRating?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'number?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('number >= 1 & number <= 100'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
