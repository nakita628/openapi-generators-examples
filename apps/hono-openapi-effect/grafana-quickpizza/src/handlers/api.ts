import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import {
  PizzaRecommendationSchema,
  PizzaSchema,
  DoughSchema,
  IngredientSchema,
  RatingSchema,
  RestrictionsSchema,
} from '../components'

export const apiHandler = new Hono()
  .post(
    '/api/pizza',
    describeRoute({
      tags: ['pizza'],
      summary: 'Get a pizza recommendation',
      description: 'Returns a randomly generated pizza with ingredients, tool, and calories',
      operationId: 'getPizzaRecommendation',
      security: [{ authToken: [] }],
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PizzaRecommendationSchema)),
              example: {
                pizza: {
                  id: 1,
                  name: 'The Savory Margherita',
                  dough: { id: 1, name: 'Traditional', caloriesPerSlice: 200 },
                  ingredients: [
                    {
                      id: 1,
                      name: 'Extra Virgin Olive Oil',
                      caloriesPerSlice: 120,
                      vegetarian: true,
                    },
                    { id: 2, name: 'San Marzano Tomatoes', caloriesPerSlice: 30, vegetarian: true },
                    { id: 3, name: 'Buffalo Mozzarella', caloriesPerSlice: 150, vegetarian: true },
                    { id: 4, name: 'Fresh Basil', caloriesPerSlice: 5, vegetarian: true },
                  ],
                  tool: 'Wood Fired Oven',
                },
                calories: 505,
                vegetarian: true,
              },
            },
          },
        },
        '401': { description: 'Unauthorized' },
        '500': { description: 'Internal server error' },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(RestrictionsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/pizza/:id',
    describeRoute({
      tags: ['pizza'],
      summary: 'Get a specific pizza recommendation',
      description: 'Returns a specific pizza recommendation by ID',
      operationId: 'getPizzaById',
      security: [{ authToken: [] }],
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(PizzaSchema)) },
          },
        },
        '404': { description: 'Pizza not found' },
        '500': { description: 'Internal server error' },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/ingredients/:type',
    describeRoute({
      tags: ['pizza'],
      summary: 'Get ingredients by type',
      description:
        'Returns ingredients of a specific type (olive_oil, tomato, mozzarella, topping)',
      operationId: 'getIngredientsByType',
      security: [{ authToken: [] }],
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    ingredients: Schema.optionalKey(Schema.Array(IngredientSchema)),
                  }),
                ),
              ),
              example: {
                ingredients: [
                  { id: 1, name: 'Pepperoni', caloriesPerSlice: 90, vegetarian: false },
                  { id: 2, name: 'Mushrooms', caloriesPerSlice: 15, vegetarian: true },
                ],
              },
            },
          },
        },
        '400': { description: 'Invalid ingredient type' },
        '401': { description: 'Unauthorized' },
        '500': { description: 'Internal server error' },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ type: Schema.Literals(['olive_oil', 'tomato', 'mozzarella', 'topping']) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/doughs',
    describeRoute({
      tags: ['pizza'],
      summary: 'Get all doughs',
      description: 'Returns all available dough types',
      operationId: 'getDoughs',
      security: [{ authToken: [] }],
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ doughs: Schema.optionalKey(Schema.Array(DoughSchema)) }),
                ),
              ),
              example: {
                doughs: [
                  { id: 1, name: 'Traditional', caloriesPerSlice: 200 },
                  { id: 2, name: 'Thin Crust', caloriesPerSlice: 150 },
                  { id: 3, name: 'Deep Dish', caloriesPerSlice: 300 },
                ],
              },
            },
          },
        },
        '401': { description: 'Unauthorized' },
        '500': { description: 'Internal server error' },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/tools',
    describeRoute({
      tags: ['pizza'],
      summary: 'Get all tools',
      description: 'Returns all available pizza-making tools',
      operationId: 'getTools',
      security: [{ authToken: [] }],
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ tools: Schema.optionalKey(Schema.Array(Schema.String)) }),
                ),
              ),
              example: { tools: ['Wood Fired Oven', 'Pizza Stone', 'Gas Oven', 'Electric Oven'] },
            },
          },
        },
        '401': { description: 'Unauthorized' },
        '500': { description: 'Internal server error' },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/ratings',
    describeRoute({
      tags: ['ratings'],
      summary: 'Get all ratings by user',
      description: 'Returns all ratings made by the current user',
      operationId: 'getRatings',
      security: [{ authToken: [] }],
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ ratings: Schema.optionalKey(Schema.Array(RatingSchema)) }),
                ),
              ),
              example: {
                ratings: [
                  { id: 1, stars: 5, pizza_id: 1 },
                  { id: 2, stars: 4, pizza_id: 2 },
                ],
              },
            },
          },
        },
        '401': { description: 'Unauthorized' },
        '500': { description: 'Internal server error' },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/ratings',
    describeRoute({
      tags: ['ratings'],
      summary: 'Create a new rating',
      description: 'Record a new pizza rating',
      operationId: 'createRating',
      security: [{ authToken: [] }],
      responses: {
        '201': {
          description: 'Rating created successfully',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RatingSchema)),
              example: { id: 1, stars: 5, pizza_id: 1 },
            },
          },
        },
        '400': { description: 'Invalid input' },
        '401': { description: 'Unauthorized' },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(RatingSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/ratings',
    describeRoute({
      tags: ['ratings'],
      summary: 'Delete all ratings',
      description: 'Delete all ratings for the current user',
      operationId: 'deleteAllRatings',
      security: [{ authToken: [] }],
      responses: {
        '204': { description: 'All ratings deleted successfully' },
        '401': { description: 'Unauthorized' },
        '500': { description: 'Internal server error' },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/ratings/:id',
    describeRoute({
      tags: ['ratings'],
      summary: 'Get a specific rating',
      description: 'Get a specific rating by ID',
      operationId: 'getRatingById',
      security: [{ authToken: [] }],
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RatingSchema)),
              example: { id: 1, stars: 5, pizza_id: 1 },
            },
          },
        },
        '401': { description: 'Unauthorized' },
        '404': { description: 'Rating not found' },
        '500': { description: 'Internal server error' },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/ratings/:id',
    describeRoute({
      tags: ['ratings'],
      summary: 'Update a rating',
      description: 'Update an existing rating',
      operationId: 'updateRating',
      security: [{ authToken: [] }],
      responses: {
        '200': {
          description: 'Rating updated successfully',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RatingSchema)),
              example: { id: 1, stars: 4, pizza_id: 1 },
            },
          },
        },
        '400': { description: 'Invalid input' },
        '401': { description: 'Unauthorized' },
        '404': { description: 'Rating not found' },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(RatingSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/ratings/:id',
    describeRoute({
      tags: ['ratings'],
      summary: 'Delete a rating',
      description: 'Delete a rating by ID',
      operationId: 'deleteRating',
      security: [{ authToken: [] }],
      responses: {
        '204': { description: 'Rating deleted successfully' },
        '401': { description: 'Unauthorized' },
        '404': { description: 'Rating not found' },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/ratings/:id',
    describeRoute({
      tags: ['ratings'],
      summary: 'Partially update a rating',
      description: 'Partially update an existing rating',
      operationId: 'patchRating',
      security: [{ authToken: [] }],
      responses: {
        '200': {
          description: 'Rating updated successfully',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RatingSchema)),
              example: { id: 1, stars: 3, pizza_id: 1 },
            },
          },
        },
        '400': { description: 'Invalid input' },
        '401': { description: 'Unauthorized' },
        '404': { description: 'Rating not found' },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(RatingSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/users',
    describeRoute({
      tags: ['users'],
      summary: 'Register a new user',
      description: 'Create a new user account',
      operationId: 'registerUser',
      responses: {
        '201': {
          description: 'User created successfully',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    id: Schema.optionalKey(
                      Schema.Union([
                        Schema.BigInt,
                        Schema.Number.check(Schema.isInt()),
                        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                      ])
                        .pipe(
                          Schema.decodeTo(
                            Schema.BigInt,
                            SchemaTransformation.transform({
                              decode: (input) => BigInt(input),
                              encode: (output) => output,
                            }),
                          ),
                        )
                        .check(
                          Schema.isBetweenBigInt({
                            minimum: -9223372036854775808n,
                            maximum: 9223372036854775807n,
                          }),
                        ),
                    ),
                    username: Schema.optionalKey(Schema.String),
                  }),
                ),
              ),
              example: { id: 1, username: 'pizzalover123' },
            },
          },
        },
        '400': { description: 'Invalid input or username already taken' },
      },
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          username: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 32, {
              expected: 'a string of at most 32 characters',
            }),
          ),
          password: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/users/token/login',
    describeRoute({
      tags: ['users'],
      summary: 'User login',
      description: 'Authenticate a user and receive an auth token',
      operationId: 'loginUser',
      responses: {
        '200': {
          description: 'Login successful',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ token: Schema.optionalKey(Schema.String) }),
                ),
              ),
              example: { token: 'abcdef1234567890' },
            },
          },
        },
        '401': { description: 'Invalid credentials' },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          set_cookie: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          username: Schema.String,
          password: Schema.String,
          csrf: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/users/token/logout',
    describeRoute({
      tags: ['users'],
      summary: 'User logout',
      description: 'Invalidate the user token cookie',
      operationId: 'logoutUser',
      security: [{ authToken: [] }],
      responses: {
        '200': { description: 'Logout successful' },
        '401': { description: 'Unauthorized' },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/login',
    describeRoute({
      tags: ['users'],
      summary: 'Admin login',
      description: 'Login as an administrator',
      operationId: 'adminLogin',
      responses: {
        '200': {
          description: 'Admin login successful',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ token: Schema.optionalKey(Schema.String) }),
                ),
              ),
              example: { token: 'c7jn1o1kb71p30h7f1bg' },
            },
          },
          headers: {
            'Set-Cookie': {
              schema: {
                type: 'string',
                example: 'admin_token=c7jn1o1kb71p30h7f1bg; Path=/; SameSite=Strict',
              },
            },
          },
        },
        '400': { description: 'Missing credentials' },
        '401': { description: 'Invalid credentials' },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ user: Schema.String, password: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/csrf-token',
    describeRoute({
      tags: ['users'],
      summary: 'Get CSRF token',
      description: 'Get a CSRF token for form submissions',
      operationId: 'getCsrfToken',
      responses: {
        '200': {
          description: 'CSRF token set in cookies',
          headers: {
            'Set-Cookie': {
              schema: {
                type: 'string',
                example: 'csrf_token=abc123def456ghi789; Path=/; SameSite=Strict',
              },
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/quotes',
    describeRoute({
      tags: ['pizza-text'],
      summary: 'Get pizza quotes',
      description: 'Returns a list of pizza-related quotes',
      operationId: 'getQuotes',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ quotes: Schema.optionalKey(Schema.Array(Schema.String)) }),
                ),
              ),
              example: {
                quotes: [
                  'Life is too short for bad pizza.',
                  'A slice a day keeps the sadness away.',
                  'In crust we trust.',
                ],
              },
            },
          },
        },
        '500': { description: 'Internal server error' },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/names',
    describeRoute({
      tags: ['pizza-text'],
      summary: 'Get classical names',
      description: 'Returns a list of classical names for pizza naming',
      operationId: 'getNames',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ names: Schema.optionalKey(Schema.Array(Schema.String)) }),
                ),
              ),
              example: { names: ['Margherita', 'Napolitana', 'Quattro Formaggi', 'Diavola'] },
            },
          },
        },
        '500': { description: 'Internal server error' },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/adjectives',
    describeRoute({
      tags: ['pizza-text'],
      summary: 'Get adjectives',
      description: 'Returns a list of adjectives for pizza naming',
      operationId: 'getAdjectives',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ adjectives: Schema.optionalKey(Schema.Array(Schema.String)) }),
                ),
              ),
              example: { adjectives: ['Savory', 'Delicious', 'Crispy', 'Amazing'] },
            },
          },
        },
        '500': { description: 'Internal server error' },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/config',
    describeRoute({
      tags: ['system'],
      summary: 'Get application configuration',
      description: 'Get the current application configuration',
      operationId: 'getConfig',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Record(Schema.String, Schema.String)),
              ),
              example: { version: '1.0.0', environment: 'development' },
            },
          },
        },
        '500': { description: 'Internal server error' },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/status/:status',
    describeRoute({
      tags: ['httptesting'],
      summary: 'Return specific status code',
      description:
        'Returns the specified HTTP status code. The status code must be between 100 and 599 (inclusive). Any values outside this range will result in a 400 Bad Request response.',
      operationId: 'getStatus',
      responses: { default: { description: 'Response with the requested status code' } },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(100),
              Schema.isLessThanOrEqualTo(599),
            ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/bytes/:n',
    describeRoute({
      tags: ['httptesting'],
      summary: 'Get random bytes',
      description: 'Returns n random bytes',
      operationId: 'getBytes',
      responses: {
        '200': {
          description: 'Random bytes',
          content: {
            'application/octet-stream': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.instanceOf(File))),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          n: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/delay/:delay',
    describeRoute({
      tags: ['httptesting'],
      summary: 'Delayed response',
      description: 'Delays the response for the specified time',
      operationId: 'getDelay',
      responses: { '200': { description: 'Response after delay' } },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ delay: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/get',
    describeRoute({
      tags: ['httptesting'],
      summary: 'Simple GET endpoint',
      description: 'Test endpoint for GET requests',
      operationId: 'httpGet',
      responses: { '200': { description: 'OK' } },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/delete',
    describeRoute({
      tags: ['httptesting'],
      summary: 'Simple DELETE endpoint',
      description: 'Test endpoint for DELETE requests',
      operationId: 'httpDelete',
      responses: { '200': { description: 'OK' } },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/post',
    describeRoute({
      tags: ['httptesting'],
      summary: 'Echo POST data',
      description: 'Returns the POSTed data back in the response',
      operationId: 'httpPost',
      responses: {
        '200': {
          description: 'Request body echoed back',
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/put',
    describeRoute({
      tags: ['httptesting'],
      summary: 'Echo PUT data',
      description: 'Returns the PUT data back in the response',
      operationId: 'httpPut',
      responses: {
        '200': {
          description: 'Request body echoed back',
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/patch',
    describeRoute({
      tags: ['httptesting'],
      summary: 'Echo PATCH data',
      description: 'Returns the PATCH data back in the response',
      operationId: 'httpPatch',
      responses: {
        '200': {
          description: 'Request body echoed back',
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/cookies',
    describeRoute({
      tags: ['httptesting'],
      summary: 'Get cookies',
      description: 'Returns all the cookies sent with the request',
      operationId: 'getCookies',
      responses: {
        '200': {
          description: 'Cookies in the request',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    cookies: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
                  }),
                ),
              ),
              example: { cookies: { cookie1: 'value1', cookie2: 'value2' } },
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/cookies',
    describeRoute({
      tags: ['httptesting'],
      summary: 'Set cookies',
      description: 'Sets cookies according to query parameters',
      operationId: 'setCookies',
      responses: {
        '200': {
          description: 'Cookies have been set',
          headers: {
            'Set-Cookie': { schema: { type: 'string', example: 'cookieName=cookieValue' } },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ cookieName: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/headers',
    describeRoute({
      tags: ['httptesting'],
      summary: 'Get request headers',
      description: 'Returns the headers sent with the request',
      operationId: 'getHeaders',
      responses: {
        '200': {
          description: 'Headers in the request',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    headers: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
                  }),
                ),
              ),
              example: {
                headers: { 'User-Agent': 'curl/7.64.1', Accept: '*/*', Host: 'localhost:3333' },
              },
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/basic-auth/:username/:password',
    describeRoute({
      tags: ['httptesting'],
      summary: 'Basic auth test',
      description: 'Test endpoint for basic auth',
      operationId: 'basicAuth',
      responses: {
        '200': {
          description: 'Basic auth result',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    user: Schema.optionalKey(Schema.String),
                    password: Schema.optionalKey(Schema.String),
                    authenticated: Schema.optionalKey(Schema.Boolean),
                  }),
                ),
              ),
              example: { user: 'user', password: 'password', authenticated: true },
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ username: Schema.String, password: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/json',
    describeRoute({
      tags: ['httptesting'],
      summary: 'Query params as JSON',
      description: 'Returns the query parameters as JSON',
      operationId: 'getJson',
      responses: {
        '200': {
          description: 'Query parameters as JSON',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Record(Schema.String, Schema.String)),
              ),
              example: { param1: 'value1', param2: 'value2' },
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ param: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/xml',
    describeRoute({
      tags: ['httptesting'],
      summary: 'Query params as XML',
      description: 'Returns the query parameters as XML',
      operationId: 'getXml',
      responses: {
        '200': {
          description: 'Query parameters as XML',
          content: {
            'application/xml': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    params: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          key: Schema.optionalKey(Schema.String),
                          value: Schema.optionalKey(Schema.String),
                          index: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
              example:
                '<response>\n  <params>\n    <key>param1</key>\n    <value>value1</value>\n    <index>0</index>\n  </params>\n  <params>\n    <key>param2</key>\n    <value>value2</value>\n    <index>1</index>\n  </params>\n</response>\n',
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ param: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
