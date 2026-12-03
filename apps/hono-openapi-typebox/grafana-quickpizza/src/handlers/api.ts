import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  PizzaRecommendationSchema,
  PizzaSchema,
  DoughSchema,
  IngredientSchema,
  RatingSchema,
  RestrictionsSchema,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
              schema: resolver(toStandardSchemaV1(PizzaRecommendationSchema)),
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
    validator('json', toStandardSchemaV1(RestrictionsSchema)),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(PizzaSchema)) } },
        },
        '404': { description: 'Pizza not found' },
        '500': { description: 'Internal server error' },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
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
                toStandardSchemaV1(
                  Type.Object({ ingredients: Type.Optional(Type.Array(IngredientSchema)) }),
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
      toStandardSchemaV1(
        Type.Object({
          type: Type.Union([
            Type.Literal('olive_oil'),
            Type.Literal('tomato'),
            Type.Literal('mozzarella'),
            Type.Literal('topping'),
          ]),
        }),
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
                toStandardSchemaV1(Type.Object({ doughs: Type.Optional(Type.Array(DoughSchema)) })),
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
                toStandardSchemaV1(
                  Type.Object({ tools: Type.Optional(Type.Array(Type.String())) }),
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
                toStandardSchemaV1(
                  Type.Object({ ratings: Type.Optional(Type.Array(RatingSchema)) }),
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
              schema: resolver(toStandardSchemaV1(RatingSchema)),
              example: { id: 1, stars: 5, pizza_id: 1 },
            },
          },
        },
        '400': { description: 'Invalid input' },
        '401': { description: 'Unauthorized' },
      },
    }),
    validator('json', toStandardSchemaV1(RatingSchema)),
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
              schema: resolver(toStandardSchemaV1(RatingSchema)),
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
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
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
              schema: resolver(toStandardSchemaV1(RatingSchema)),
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
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(RatingSchema)),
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
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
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
              schema: resolver(toStandardSchemaV1(RatingSchema)),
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
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(RatingSchema)),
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
                toStandardSchemaV1(
                  Type.Object({
                    id: Type.Optional(Type.Integer()),
                    username: Type.Optional(Type.String()),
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
      toStandardSchemaV1(
        Type.Object({ username: Type.String({ maxLength: 32 }), password: Type.String() }),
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
                toStandardSchemaV1(Type.Object({ token: Type.Optional(Type.String()) })),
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
      toStandardSchemaV1(
        Type.Object({
          set_cookie: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          username: Type.String(),
          password: Type.String(),
          csrf: Type.Optional(Type.String()),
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
                toStandardSchemaV1(Type.Object({ token: Type.Optional(Type.String()) })),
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
      toStandardSchemaV1(Type.Object({ user: Type.String(), password: Type.String() })),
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
                toStandardSchemaV1(
                  Type.Object({ quotes: Type.Optional(Type.Array(Type.String())) }),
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
                toStandardSchemaV1(
                  Type.Object({ names: Type.Optional(Type.Array(Type.String())) }),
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
                toStandardSchemaV1(
                  Type.Object({ adjectives: Type.Optional(Type.Array(Type.String())) }),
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
              schema: resolver(toStandardSchemaV1(Type.Record(Type.String(), Type.String()))),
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
      toStandardSchemaV1(
        Type.Object({
          status: Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 100,
                () => 'must be >= 100',
              ),
              (value) => Number(value) <= 599,
              () => 'must be <= 599',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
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
            'application/octet-stream': { schema: resolver(toStandardSchemaV1(Type.String())) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          n: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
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
    validator('param', toStandardSchemaV1(Type.Object({ delay: Type.String() }))),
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
          content: { '*/*': { schema: resolver(toStandardSchemaV1(Type.String())) } },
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
          content: { '*/*': { schema: resolver(toStandardSchemaV1(Type.String())) } },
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
          content: { '*/*': { schema: resolver(toStandardSchemaV1(Type.String())) } },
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
                toStandardSchemaV1(
                  Type.Object({
                    cookies: Type.Optional(Type.Record(Type.String(), Type.String())),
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
      toStandardSchemaV1(Type.Object({ cookieName: Type.Optional(Type.String()) })),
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
                toStandardSchemaV1(
                  Type.Object({
                    headers: Type.Optional(Type.Record(Type.String(), Type.String())),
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
                toStandardSchemaV1(
                  Type.Object({
                    user: Type.Optional(Type.String()),
                    password: Type.Optional(Type.String()),
                    authenticated: Type.Optional(Type.Boolean()),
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
      toStandardSchemaV1(Type.Object({ username: Type.String(), password: Type.String() })),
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
              schema: resolver(toStandardSchemaV1(Type.Record(Type.String(), Type.String()))),
              example: { param1: 'value1', param2: 'value2' },
            },
          },
        },
      },
    }),
    validator('query', toStandardSchemaV1(Type.Object({ param: Type.Optional(Type.String()) }))),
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
                toStandardSchemaV1(
                  Type.Object({
                    params: Type.Optional(
                      Type.Array(
                        Type.Object({
                          key: Type.Optional(Type.String()),
                          value: Type.Optional(Type.String()),
                          index: Type.Optional(Type.Integer()),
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
    validator('query', toStandardSchemaV1(Type.Object({ param: Type.Optional(Type.String()) }))),
    (c) => { throw new Error('Not implemented') },
  )
