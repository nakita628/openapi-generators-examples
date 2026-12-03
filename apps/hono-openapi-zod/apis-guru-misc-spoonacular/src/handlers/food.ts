import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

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
                z
                  .object({ answerText: z.string().min(1), media: z.array(z.object({})) })
                  .meta({ description: '' }),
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
    validator(
      'query',
      z.object({
        text: z.string().meta({ examples: ['donut recipes'] }),
        contextId: z
          .string()
          .meta({ examples: ['342938'] })
          .exactOptional(),
      }),
    ),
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
                z
                  .object({
                    suggests: z.object({
                      _: z
                        .array(z.object({ name: z.string().min(1) }))
                        .min(0)
                        .refine((val) => new Set(val).size === val.length),
                    }),
                    words: z.array(z.object({})),
                  })
                  .meta({ description: '' }),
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
      z.object({
        query: z.string().meta({ examples: ['tell'] }),
        number: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [5] })
          .exactOptional(),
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
                z
                  .object({
                    customFoods: z
                      .array(
                        z.object({
                          id: z.int(),
                          imageUrl: z.string().min(1),
                          price: z.number(),
                          servings: z.number(),
                          title: z.string().min(1),
                        }),
                      )
                      .min(0)
                      .refine((val) => new Set(val).size === val.length),
                    number: z.int(),
                    offset: z.int(),
                    type: z.string().min(1),
                  })
                  .meta({ description: '' }),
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
      z.object({
        query: z
          .string()
          .meta({ examples: ['burger'] })
          .exactOptional(),
        username: z.string().meta({ examples: ['dsky'] }),
        hash: z.string().meta({ examples: ['4b5v4398573406'] }),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(900),
          )
          .exactOptional(),
        number: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(10)
          .meta({ examples: [10] })
          .exactOptional(),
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
                z
                  .object({
                    annotations: z
                      .array(
                        z.object({
                          annotation: z.string().min(1),
                          image: z.string().min(1),
                          tag: z.string().min(1),
                        }),
                      )
                      .min(0)
                      .refine((val) => new Set(val).size === val.length),
                  })
                  .meta({ description: '' }),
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
      z.object({
        'content-type': z
          .enum(['application/x-www-form-urlencoded', 'application/json', 'multipart/form-data'])
          .meta({ examples: ['application/json'] })
          .exactOptional(),
      }),
    ),
    validator('form', z.string()),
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
                z
                  .object({
                    category: z.object({ name: z.string().min(1), probability: z.number() }),
                    nutrition: z.object({
                      calories: z.object({
                        confidenceRange95Percent: z.object({ max: z.number(), min: z.number() }),
                        standardDeviation: z.number(),
                        unit: z.string().min(1),
                        value: z.number(),
                      }),
                      carbs: z.object({
                        confidenceRange95Percent: z.object({ max: z.number(), min: z.number() }),
                        standardDeviation: z.number(),
                        unit: z.string().min(1),
                        value: z.number(),
                      }),
                      fat: z.object({
                        confidenceRange95Percent: z.object({ max: z.number(), min: z.number() }),
                        standardDeviation: z.number(),
                        unit: z.string().min(1),
                        value: z.number(),
                      }),
                      protein: z.object({
                        confidenceRange95Percent: z.object({ max: z.number(), min: z.number() }),
                        standardDeviation: z.number(),
                        unit: z.string().min(1),
                        value: z.number(),
                      }),
                      recipesUsed: z.int(),
                    }),
                    recipes: z
                      .array(
                        z.object({
                          id: z.int(),
                          imageType: z.string().min(1),
                          title: z.string().min(1),
                          url: z.string().min(1),
                        }),
                      )
                      .min(0)
                      .refine((val) => new Set(val).size === val.length),
                  })
                  .meta({ description: '' }),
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
    validator(
      'query',
      z.object({
        imageUrl: z
          .string()
          .meta({ examples: ['https://spoonacular.com/recipeImages/635350-240x150.jpg'] }),
      }),
    ),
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
                z
                  .object({ category: z.string().min(1), probability: z.number() })
                  .meta({ description: '' }),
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
    validator(
      'query',
      z.object({
        imageUrl: z
          .string()
          .meta({ examples: ['https://spoonacular.com/recipeImages/635350-240x150.jpg'] }),
      }),
    ),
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
                z
                  .array(
                    z.object({
                      aisle: z.string().min(1).exactOptional(),
                      id: z.int().exactOptional(),
                      image: z.string().min(1),
                      name: z.string().min(1),
                      possibleUnits: z.array(z.string()).exactOptional(),
                    }),
                  )
                  .min(0)
                  .refine((val) => new Set(val).size === val.length)
                  .meta({ description: '' }),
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
      z.object({
        query: z
          .string()
          .meta({ examples: ['burger'] })
          .exactOptional(),
        number: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(10)
          .meta({ examples: [10] })
          .exactOptional(),
        metaInformation: z
          .stringbool()
          .meta({ examples: [false] })
          .exactOptional(),
        intolerances: z
          .string()
          .meta({ examples: ['egg'] })
          .exactOptional(),
        language: z
          .enum(['en', 'de'])
          .meta({ examples: ['en'] })
          .exactOptional(),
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
                z
                  .object({
                    ingredients: z
                      .array(
                        z.object({
                          glycemicIndex: z.number(),
                          glycemicLoad: z.number(),
                          id: z.int(),
                          original: z.string().min(1),
                        }),
                      )
                      .min(0)
                      .refine((val) => new Set(val).size === val.length),
                    totalGlycemicLoad: z.number(),
                  })
                  .meta({ description: '' }),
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
    validator(
      'query',
      z.object({
        language: z
          .enum(['en', 'de'])
          .meta({ examples: ['en'] })
          .exactOptional(),
      }),
    ),
    validator('json', z.object({ ingredients: z.array(z.string()) }).meta({ description: '' })),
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
                z
                  .array(
                    z.object({
                      ingredientImage: z.string().min(1),
                      meta: z.array(z.string()),
                      original: z.string().min(1),
                      originalName: z.string().min(1),
                      products: z
                        .array(
                          z.object({
                            id: z.int(),
                            title: z.string().min(1),
                            upc: z.string().min(1),
                          }),
                        )
                        .min(0)
                        .refine((val) => new Set(val).size === val.length),
                    }),
                  )
                  .min(0)
                  .refine((val) => new Set(val).size === val.length)
                  .meta({ description: '' }),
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
    validator(
      'json',
      z
        .object({ ingredients: z.array(z.string()), servings: z.number() })
        .meta({ description: '' }),
    ),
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
                z
                  .object({
                    number: z.int(),
                    offset: z.int(),
                    results: z
                      .array(
                        z.object({
                          id: z.int(),
                          image: z.string().min(1),
                          name: z.string().min(1),
                        }),
                      )
                      .min(0)
                      .refine((val) => new Set(val).size === val.length),
                    totalResults: z.int(),
                  })
                  .meta({ description: '' }),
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
      z.object({
        query: z
          .string()
          .meta({ examples: ['burger'] })
          .exactOptional(),
        addChildren: z
          .stringbool()
          .meta({ examples: [true] })
          .exactOptional(),
        minProteinPercent: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [10] })
          .exactOptional(),
        maxProteinPercent: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [90] })
          .exactOptional(),
        minFatPercent: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [10] })
          .exactOptional(),
        maxFatPercent: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [90] })
          .exactOptional(),
        minCarbsPercent: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [10] })
          .exactOptional(),
        maxCarbsPercent: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [90] })
          .exactOptional(),
        metaInformation: z
          .stringbool()
          .meta({ examples: [false] })
          .exactOptional(),
        intolerances: z
          .string()
          .meta({ examples: ['egg'] })
          .exactOptional(),
        sort: z
          .string()
          .meta({ examples: ['calories'] })
          .exactOptional(),
        sortDirection: z
          .string()
          .meta({ examples: ['asc'] })
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(900),
          )
          .exactOptional(),
        number: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(10)
          .meta({ examples: [10] })
          .exactOptional(),
        language: z
          .enum(['en', 'de'])
          .meta({ examples: ['en'] })
          .exactOptional(),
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
                z
                  .object({
                    ingredient: z.string().min(1),
                    message: z.string().min(1),
                    substitutes: z.array(z.string()),
                  })
                  .meta({ description: '' }),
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
    validator('query', z.object({ ingredientName: z.string().meta({ examples: ['butter'] }) })),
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
                z.object({ amount: z.number(), unit: z.string().min(1) }).meta({ description: '' }),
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
      z.object({
        id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [9266] }),
      }),
    ),
    validator(
      'query',
      z.object({
        nutrient: z.string().meta({ examples: ['protein'] }),
        target: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [2] }),
        unit: z
          .string()
          .meta({ examples: ['oz'] })
          .exactOptional(),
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
                z
                  .object({
                    aisle: z.string().min(1),
                    amount: z.number(),
                    categoryPath: z.array(z.string()),
                    consistency: z.string().min(1),
                    estimatedCost: z.object({ unit: z.string().min(1), value: z.number() }),
                    id: z.int(),
                    image: z.string().min(1),
                    meta: z.array(z.object({})),
                    name: z.string().min(1),
                    nameClean: z.string().min(1),
                    nutrition: z.object({
                      caloricBreakdown: z.object({
                        percentCarbs: z.number(),
                        percentFat: z.number(),
                        percentProtein: z.number(),
                      }),
                      nutrients: z
                        .array(
                          z.object({
                            amount: z.number(),
                            name: z.string().min(1),
                            percentOfDailyNeeds: z.number(),
                            unit: z.string().min(1),
                          }),
                        )
                        .min(0)
                        .refine((val) => new Set(val).size === val.length),
                      properties: z
                        .array(
                          z.object({
                            amount: z.number(),
                            name: z.string().min(1),
                            unit: z.string(),
                          }),
                        )
                        .min(0)
                        .refine((val) => new Set(val).size === val.length),
                      weightPerServing: z.object({ amount: z.number(), unit: z.string().min(1) }),
                    }),
                    original: z.string().min(1),
                    originalName: z.string().min(1),
                    possibleUnits: z.array(z.string()),
                    shoppingListUnits: z.array(z.string()),
                    unit: z.string(),
                    unitLong: z.string(),
                    unitShort: z.string(),
                  })
                  .meta({ description: '' }),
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
      z.object({
        id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [9266] }),
      }),
    ),
    validator(
      'query',
      z.object({
        amount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [150] })
          .exactOptional(),
        unit: z
          .string()
          .meta({ examples: ['grams'] })
          .exactOptional(),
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
                z
                  .object({
                    ingredient: z.string().min(1),
                    message: z.string().min(1),
                    substitutes: z.array(z.string()),
                  })
                  .meta({ description: '' }),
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
      z.object({
        id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [1001] }),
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
              schema: resolver(z.object({ text: z.string().min(1) }).meta({ description: '' })),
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
                z
                  .object({
                    menuItems: z
                      .array(
                        z.object({
                          id: z.int(),
                          image: z.string().min(1),
                          imageType: z.string().min(1),
                          restaurantChain: z.string().min(1),
                          servings: z
                            .object({
                              number: z.number(),
                              size: z.number(),
                              unit: z.string().min(1),
                            })
                            .exactOptional(),
                          title: z.string().min(1),
                        }),
                      )
                      .min(0)
                      .refine((val) => new Set(val).size === val.length),
                    number: z.int(),
                    offset: z.int(),
                    totalMenuItems: z.int(),
                    type: z.string().min(1),
                  })
                  .meta({ description: '' }),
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
      z.object({
        query: z
          .string()
          .meta({ examples: ['burger'] })
          .exactOptional(),
        minCalories: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [50] })
          .exactOptional(),
        maxCalories: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [800] })
          .exactOptional(),
        minCarbs: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [10] })
          .exactOptional(),
        maxCarbs: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [100] })
          .exactOptional(),
        minProtein: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [10] })
          .exactOptional(),
        maxProtein: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [100] })
          .exactOptional(),
        minFat: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        maxFat: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [100] })
          .exactOptional(),
        addMenuItemInformation: z
          .stringbool()
          .pipe(z.union([z.literal(false), z.literal(true)]))
          .meta({ examples: [true] })
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(900),
          )
          .exactOptional(),
        number: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(10)
          .meta({ examples: [10] })
          .exactOptional(),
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
                z
                  .object({
                    results: z
                      .array(z.object({ id: z.int(), title: z.string().min(1) }))
                      .min(0)
                      .refine((val) => new Set(val).size === val.length),
                  })
                  .meta({ description: '' }),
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
      z.object({
        query: z.string().meta({ examples: ['chicke'] }),
        number: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().min(1).max(25),
          )
          .meta({ examples: [10] })
          .exactOptional(),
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
                z
                  .object({
                    badges: z.array(z.string()),
                    breadcrumbs: z.array(z.string()),
                    generatedText: z.string().exactOptional(),
                    id: z.int(),
                    imageType: z.string().min(1),
                    likes: z.number(),
                    nutrition: z.object({
                      caloricBreakdown: z.object({
                        percentCarbs: z.number(),
                        percentFat: z.number(),
                        percentProtein: z.number(),
                      }),
                      nutrients: z
                        .array(
                          z.object({
                            amount: z.number(),
                            name: z.string().min(1),
                            percentOfDailyNeeds: z.number(),
                            unit: z.string().min(1),
                          }),
                        )
                        .min(0)
                        .refine((val) => new Set(val).size === val.length),
                    }),
                    price: z.number().exactOptional(),
                    restaurantChain: z.string().min(1),
                    servings: z.object({
                      number: z.number(),
                      size: z.number(),
                      unit: z.string().min(1),
                    }),
                    spoonacularScore: z.number().exactOptional(),
                    title: z.string().min(1),
                  })
                  .meta({ description: '' }),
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
      z.object({
        id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [424571] }),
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
          content: { 'text/html': { schema: resolver(z.string()) } },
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
      z.object({
        id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [342313] }),
      }),
    ),
    validator(
      'query',
      z.object({
        defaultCss: z
          .stringbool()
          .default(true)
          .meta({ examples: [false] })
          .exactOptional(),
        showOptionalNutrients: z
          .stringbool()
          .meta({ examples: [false] })
          .exactOptional(),
        showZeroValues: z
          .stringbool()
          .meta({ examples: [false] })
          .exactOptional(),
        showIngredients: z
          .stringbool()
          .meta({ examples: [false] })
          .exactOptional(),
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
          content: { 'image/png': { schema: resolver(z.object({})) } },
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
      z.object({
        id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [342313] }),
      }),
    ),
    validator(
      'query',
      z.object({
        showOptionalNutrients: z
          .stringbool()
          .meta({ examples: [false] })
          .exactOptional(),
        showZeroValues: z
          .stringbool()
          .meta({ examples: [false] })
          .exactOptional(),
        showIngredients: z
          .stringbool()
          .meta({ examples: [false] })
          .exactOptional(),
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
          content: { 'text/html': { schema: resolver(z.string()) } },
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
      z.object({
        id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [1003464] }),
      }),
    ),
    validator(
      'query',
      z.object({
        defaultCss: z
          .stringbool()
          .default(true)
          .meta({ examples: [false] })
          .exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        accept: z
          .enum(['application/json', 'text/html', 'media/*'])
          .meta({ examples: ['application/json'] })
          .exactOptional(),
      }),
    ),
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
          content: { 'image/png': { schema: resolver(z.object({})) } },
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
      z.object({
        id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [424571] }),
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
                z
                  .object({
                    breadcrumbs: z.array(z.string()),
                    category: z.string().min(1),
                    cleanTitle: z.string().min(1),
                    image: z.string().min(1),
                    usdaCode: z.int(),
                  })
                  .meta({ description: '' }),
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
    validator(
      'query',
      z.object({
        locale: z
          .enum(['en_US', 'en_GB'])
          .meta({ examples: ['en_US'] })
          .exactOptional(),
      }),
    ),
    validator(
      'json',
      z
        .object({ plu_code: z.string(), title: z.string().min(1), upc: z.string() })
        .meta({ description: '' }),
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
                z
                  .array(
                    z.object({
                      breadcrumbs: z.array(z.string()),
                      category: z.string().min(1),
                      cleanTitle: z.string().min(1),
                      image: z.string().min(1),
                      usdaCode: z.int(),
                    }),
                  )
                  .min(0)
                  .refine((val) => new Set(val).size === val.length)
                  .meta({ description: '' }),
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
    validator(
      'query',
      z.object({
        locale: z
          .string()
          .meta({ examples: ['en_US'] })
          .exactOptional(),
      }),
    ),
    validator(
      'json',
      z
        .array(z.object({ plu_code: z.string(), title: z.string().min(1), upc: z.string() }))
        .min(0)
        .refine((val) => new Set(val).size === val.length)
        .meta({ description: '' }),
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
                z
                  .object({
                    number: z.int(),
                    offset: z.int(),
                    products: z
                      .array(
                        z.object({
                          id: z.int(),
                          imageType: z.string().min(1),
                          title: z.string().min(1),
                        }),
                      )
                      .min(0)
                      .refine((val) => new Set(val).size === val.length),
                    totalProducts: z.int(),
                    type: z.string().min(1),
                  })
                  .meta({ description: '' }),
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
      z.object({
        query: z
          .string()
          .meta({ examples: ['burger'] })
          .exactOptional(),
        minCalories: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [50] })
          .exactOptional(),
        maxCalories: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [800] })
          .exactOptional(),
        minCarbs: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [10] })
          .exactOptional(),
        maxCarbs: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [100] })
          .exactOptional(),
        minProtein: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [10] })
          .exactOptional(),
        maxProtein: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [100] })
          .exactOptional(),
        minFat: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        maxFat: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [100] })
          .exactOptional(),
        addProductInformation: z
          .stringbool()
          .pipe(z.union([z.literal(false), z.literal(true)]))
          .meta({ examples: [true] })
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(900),
          )
          .exactOptional(),
        number: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(10)
          .meta({ examples: [10] })
          .exactOptional(),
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
                z
                  .object({
                    results: z
                      .array(z.object({ id: z.int(), title: z.string().min(1) }))
                      .min(0)
                      .refine((val) => new Set(val).size === val.length),
                  })
                  .meta({ description: '' }),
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
      z.object({
        query: z.string().meta({ examples: ['chicke'] }),
        number: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(25),
          )
          .meta({ examples: [10] })
          .exactOptional(),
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
                z
                  .object({
                    badges: z.array(z.string()),
                    breadcrumbs: z.array(z.string()),
                    generatedText: z.string().min(1),
                    id: z.int(),
                    imageType: z.string().min(1),
                    importantBadges: z.array(z.string()),
                    ingredientCount: z.int().exactOptional(),
                    ingredientList: z.string().min(1),
                    ingredients: z
                      .array(
                        z.object({
                          description: z.any().exactOptional(),
                          name: z.string(),
                          safety_level: z.any().exactOptional(),
                        }),
                      )
                      .min(0)
                      .refine((val) => new Set(val).size === val.length),
                    likes: z.number(),
                    nutrition: z.object({
                      caloricBreakdown: z.object({
                        percentCarbs: z.number(),
                        percentFat: z.number(),
                        percentProtein: z.number(),
                      }),
                      nutrients: z
                        .array(
                          z.object({
                            amount: z.number(),
                            name: z.string().min(1),
                            percentOfDailyNeeds: z.number(),
                            unit: z.string().min(1),
                          }),
                        )
                        .min(0)
                        .refine((val) => new Set(val).size === val.length),
                    }),
                    price: z.number(),
                    servings: z.object({
                      number: z.number(),
                      size: z.number(),
                      unit: z.string().min(1),
                    }),
                    spoonacularScore: z.number(),
                    title: z.string().min(1),
                  })
                  .meta({ description: '' }),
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
      z.object({
        upc: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [41631000564] }),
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
                z
                  .object({
                    comparableProducts: z.object({
                      calories: z.array(z.object({})),
                      likes: z.array(z.object({})),
                      price: z.array(z.object({})),
                      protein: z
                        .array(
                          z.object({
                            difference: z.number(),
                            id: z.int(),
                            image: z.string().min(1),
                            title: z.string().min(1),
                          }),
                        )
                        .min(0)
                        .refine((val) => new Set(val).size === val.length),
                      spoonacularScore: z
                        .array(
                          z.object({
                            difference: z.number(),
                            id: z.int(),
                            image: z.string().min(1),
                            title: z.string().min(1),
                          }),
                        )
                        .min(0)
                        .refine((val) => new Set(val).size === val.length),
                      sugar: z.array(z.object({})),
                    }),
                  })
                  .meta({ description: '' }),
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
      z.object({
        upc: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [33698816271] }),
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
                z
                  .object({
                    aisle: z.string().min(1),
                    badges: z.array(z.string()),
                    breadcrumbs: z.array(z.string()),
                    generatedText: z.any().exactOptional(),
                    id: z.int(),
                    imageType: z.string().min(1),
                    importantBadges: z.array(z.string()),
                    ingredientCount: z.int(),
                    ingredientList: z.string().min(1),
                    ingredients: z
                      .array(
                        z.object({
                          description: z.any().exactOptional(),
                          name: z.string().min(1),
                          safety_level: z.any().exactOptional(),
                        }),
                      )
                      .min(0),
                    likes: z.number(),
                    nutrition: z.object({
                      caloricBreakdown: z.object({
                        percentCarbs: z.number(),
                        percentFat: z.number(),
                        percentProtein: z.number(),
                      }),
                      nutrients: z
                        .array(
                          z.object({
                            amount: z.number(),
                            name: z.string().min(1),
                            percentOfDailyNeeds: z.number(),
                            unit: z.string().min(1),
                          }),
                        )
                        .min(0)
                        .refine((val) => new Set(val).size === val.length),
                    }),
                    price: z.number(),
                    servings: z.object({
                      number: z.number(),
                      size: z.number(),
                      unit: z.string().min(1),
                    }),
                    spoonacularScore: z.number(),
                    title: z.string().min(1),
                  })
                  .meta({ description: '' }),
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
      z.object({
        id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [22347] }),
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
          content: { 'text/html': { schema: resolver(z.string()) } },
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
      z.object({
        id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [22347] }),
      }),
    ),
    validator(
      'query',
      z.object({
        defaultCss: z
          .stringbool()
          .default(true)
          .meta({ examples: [false] })
          .exactOptional(),
        showOptionalNutrients: z
          .stringbool()
          .meta({ examples: [false] })
          .exactOptional(),
        showZeroValues: z
          .stringbool()
          .meta({ examples: [false] })
          .exactOptional(),
        showIngredients: z
          .stringbool()
          .meta({ examples: [false] })
          .exactOptional(),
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
          content: { 'image/png': { schema: resolver(z.object({})) } },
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
      z.object({
        id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [22347] }),
      }),
    ),
    validator(
      'query',
      z.object({
        showOptionalNutrients: z
          .stringbool()
          .meta({ examples: [false] })
          .exactOptional(),
        showZeroValues: z
          .stringbool()
          .meta({ examples: [false] })
          .exactOptional(),
        showIngredients: z
          .stringbool()
          .meta({ examples: [false] })
          .exactOptional(),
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
              schema: resolver(z.string()),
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
      z.object({
        id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [7657] }),
      }),
    ),
    validator(
      'query',
      z.object({
        defaultCss: z
          .stringbool()
          .default(true)
          .meta({ examples: [false] })
          .exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        accept: z
          .enum(['application/json', 'text/html', 'media/*'])
          .meta({ examples: ['application/json'] })
          .exactOptional(),
      }),
    ),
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
          content: { 'image/png': { schema: resolver(z.object({})) } },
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
      z.object({
        id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [7657] }),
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
                z.object({
                  restaurants: z
                    .array(
                      z.object({
                        _id: z.string().exactOptional(),
                        address: z
                          .object({
                            city: z.string().exactOptional(),
                            country: z.string().exactOptional(),
                            lat: z.number().exactOptional(),
                            latitude: z.number().exactOptional(),
                            lon: z.number().exactOptional(),
                            longitude: z.number().exactOptional(),
                            state: z.string().exactOptional(),
                            street_addr: z.string().exactOptional(),
                            street_addr_2: z.string().exactOptional(),
                            zipcode: z.string().exactOptional(),
                          })
                          .exactOptional(),
                        aggregated_rating_count: z.int().exactOptional(),
                        cuisines: z.array(z.string()).exactOptional(),
                        delivery_enabled: z.boolean().exactOptional(),
                        description: z.string().exactOptional(),
                        dollar_signs: z.int().exactOptional(),
                        food_photos: z.array(z.string()).exactOptional(),
                        is_open: z.boolean().exactOptional(),
                        local_hours: z
                          .object({
                            delivery: z
                              .object({
                                Friday: z.string().exactOptional(),
                                Monday: z.string().exactOptional(),
                                Saturday: z.string().exactOptional(),
                                Sunday: z.string().exactOptional(),
                                Thursday: z.string().exactOptional(),
                                Tuesday: z.string().exactOptional(),
                                Wednesday: z.string().exactOptional(),
                              })
                              .exactOptional(),
                            dine_in: z
                              .object({
                                Friday: z.string().exactOptional(),
                                Monday: z.string().exactOptional(),
                                Saturday: z.string().exactOptional(),
                                Sunday: z.string().exactOptional(),
                                Thursday: z.string().exactOptional(),
                                Tuesday: z.string().exactOptional(),
                                Wednesday: z.string().exactOptional(),
                              })
                              .exactOptional(),
                            operational: z
                              .object({
                                Friday: z.string().exactOptional(),
                                Monday: z.string().exactOptional(),
                                Saturday: z.string().exactOptional(),
                                Sunday: z.string().exactOptional(),
                                Thursday: z.string().exactOptional(),
                                Tuesday: z.string().exactOptional(),
                                Wednesday: z.string().exactOptional(),
                              })
                              .exactOptional(),
                            pickup: z
                              .object({
                                Friday: z.string().exactOptional(),
                                Monday: z.string().exactOptional(),
                                Saturday: z.string().exactOptional(),
                                Sunday: z.string().exactOptional(),
                                Thursday: z.string().exactOptional(),
                                Tuesday: z.string().exactOptional(),
                                Wednesday: z.string().exactOptional(),
                              })
                              .exactOptional(),
                          })
                          .exactOptional(),
                        logo_photos: z.array(z.string()).exactOptional(),
                        miles: z.number().exactOptional(),
                        name: z.string().exactOptional(),
                        offers_first_party_delivery: z.boolean().exactOptional(),
                        offers_third_party_delivery: z.boolean().exactOptional(),
                        phone_number: z.int().exactOptional(),
                        pickup_enabled: z.boolean().exactOptional(),
                        store_photos: z.array(z.object({})).exactOptional(),
                        type: z.string().exactOptional(),
                        weighted_rating_value: z.number().exactOptional(),
                      }),
                    )
                    .exactOptional(),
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
      z.object({
        query: z
          .string()
          .meta({ examples: ['beach cafe'] })
          .exactOptional(),
        lat: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [37.7786357] })
          .exactOptional(),
        lng: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [-122.3918135] })
          .exactOptional(),
        distance: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [2] })
          .exactOptional(),
        budget: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [20] })
          .exactOptional(),
        cuisine: z
          .string()
          .meta({ examples: ['italian'] })
          .exactOptional(),
        'min-rating': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [4.4] })
          .exactOptional(),
        'is-open': z
          .stringbool()
          .meta({ examples: [true] })
          .exactOptional(),
        sort: z
          .string()
          .meta({ examples: ['distance'] })
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [0] })
          .exactOptional(),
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
                z
                  .object({
                    limit: z.int(),
                    offset: z.int(),
                    query: z.string().min(1),
                    searchResults: z
                      .array(
                        z.object({
                          name: z.string().min(1),
                          results: z
                            .array(
                              z.object({
                                content: z.string().min(0).nullable(),
                                id: z.string(),
                                image: z.string().min(1).nullable(),
                                link: z.string().min(1).nullable(),
                                name: z.string().min(1),
                                relevance: z.number(),
                                type: z.string().min(1),
                              }),
                            )
                            .min(0)
                            .refine((val) => new Set(val).size === val.length)
                            .exactOptional(),
                          totalResults: z.int(),
                        }),
                      )
                      .min(0)
                      .refine((val) => new Set(val).size === val.length),
                    totalResults: z.int(),
                  })
                  .meta({ description: '' }),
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
      z.object({
        query: z.string().meta({ examples: ['apple'] }),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(900),
          )
          .exactOptional(),
        number: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(10)
          .meta({ examples: [10] })
          .exactOptional(),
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
                z
                  .object({
                    Articles: z
                      .array(
                        z.object({
                          dataPoints: z.array(z.object({})).exactOptional(),
                          image: z.string().min(1),
                          link: z.string().min(1),
                          name: z.string().min(1),
                        }),
                      )
                      .min(0)
                      .refine((val) => new Set(val).size === val.length),
                    'Grocery Products': z
                      .array(
                        z.object({
                          dataPoints: z
                            .array(z.object({ key: z.string().min(1), value: z.string().min(1) }))
                            .min(0)
                            .refine((val) => new Set(val).size === val.length)
                            .exactOptional(),
                          image: z.string().min(1),
                          link: z.string().min(1),
                          name: z.string().min(1),
                        }),
                      )
                      .min(0)
                      .refine((val) => new Set(val).size === val.length),
                    'Menu Items': z
                      .array(
                        z.object({
                          dataPoints: z
                            .array(z.object({ key: z.string().min(1), value: z.string().min(1) }))
                            .min(0)
                            .refine((val) => new Set(val).size === val.length)
                            .exactOptional(),
                          image: z.string().min(1),
                          link: z.string().min(1),
                          name: z.string().min(1),
                        }),
                      )
                      .min(0)
                      .refine((val) => new Set(val).size === val.length),
                    Recipes: z
                      .array(
                        z.object({
                          dataPoints: z
                            .array(z.object({ key: z.string().min(1), value: z.string().min(1) }))
                            .min(0)
                            .refine((val) => new Set(val).size === val.length)
                            .exactOptional(),
                          image: z.string().min(1),
                          link: z.string().min(1),
                          name: z.string().min(1),
                        }),
                      )
                      .min(0)
                      .refine((val) => new Set(val).size === val.length),
                  })
                  .meta({ description: '' }),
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
    validator('query', z.object({ query: z.string().meta({ examples: ['past'] }) })),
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
              schema: resolver(z.object({ text: z.string().min(1) }).meta({ description: '' })),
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
                z
                  .object({
                    totalResults: z.int(),
                    videos: z
                      .array(
                        z.object({
                          length: z.int(),
                          rating: z.number(),
                          shortTitle: z.string().min(1),
                          thumbnail: z.string().min(1),
                          title: z.string().min(1),
                          views: z.int(),
                          youTubeId: z.string().min(1),
                        }),
                      )
                      .min(0)
                      .refine((val) => new Set(val).size === val.length),
                  })
                  .meta({ description: '' }),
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
      z.object({
        query: z
          .string()
          .meta({ examples: ['burger'] })
          .exactOptional(),
        type: z
          .string()
          .meta({ examples: ['main course'] })
          .exactOptional(),
        cuisine: z
          .string()
          .meta({ examples: ['italian'] })
          .exactOptional(),
        diet: z
          .string()
          .meta({ examples: ['vegetarian'] })
          .exactOptional(),
        includeIngredients: z
          .string()
          .meta({ examples: ['tomato,cheese'] })
          .exactOptional(),
        excludeIngredients: z
          .string()
          .meta({ examples: ['eggs'] })
          .exactOptional(),
        minLength: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [0] })
          .exactOptional(),
        maxLength: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [999] })
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(900),
          )
          .exactOptional(),
        number: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(10)
          .meta({ examples: [10] })
          .exactOptional(),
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
                z.object({ wineDescription: z.string().min(1) }).meta({ description: '' }),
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
    validator('query', z.object({ wine: z.string().meta({ examples: ['merlot'] }) })),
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
                z
                  .object({ pairings: z.array(z.string()), text: z.string().min(1) })
                  .meta({ description: '' }),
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
    validator('query', z.object({ wine: z.string().meta({ examples: ['malbec'] }) })),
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
                z
                  .object({
                    pairedWines: z.array(z.string()),
                    pairingText: z.string().min(1),
                    productMatches: z
                      .array(
                        z.object({
                          averageRating: z.number(),
                          description: z.any().exactOptional(),
                          id: z.int(),
                          imageUrl: z.string().min(1),
                          link: z.string().min(1),
                          price: z.string().min(1),
                          ratingCount: z.int(),
                          score: z.number(),
                          title: z.string().min(1),
                        }),
                      )
                      .min(0)
                      .refine((val) => new Set(val).size === val.length),
                  })
                  .meta({ description: '' }),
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
      z.object({
        food: z.string().meta({ examples: ['steak'] }),
        maxPrice: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [50] })
          .exactOptional(),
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
                z
                  .object({
                    recommendedWines: z
                      .array(
                        z.object({
                          averageRating: z.number(),
                          description: z.string().min(1),
                          id: z.int(),
                          imageUrl: z.string().min(1),
                          link: z.string().min(1),
                          price: z.string().min(1),
                          ratingCount: z.int(),
                          score: z.number(),
                          title: z.string().min(1),
                        }),
                      )
                      .min(0)
                      .refine((val) => new Set(val).size === val.length),
                    totalFound: z.int(),
                  })
                  .meta({ description: '' }),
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
      z.object({
        wine: z.string().meta({ examples: ['merlot'] }),
        maxPrice: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [50] })
          .exactOptional(),
        minRating: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ examples: [0.7] })
          .exactOptional(),
        number: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().min(1).max(100),
          )
          .default(10)
          .meta({ examples: [3] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
