import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  _4XXErrorSchemaSchema,
  _500ErrorSchemaSchema,
  ClaimsResponseSchema,
  ConsumerErrorResponseSchema,
  ExternalSearchResponseSchema,
  IgnoredRestaurantIdsSchema,
  JustificationSchema,
  MenuSchema,
  MenuBaseSchema,
  MenuIngestionResponseSchema,
  OrderClaimSchema,
  OrderClaimRestaurantResponseSchema,
  PagedAvailabilitiesResponseSchema,
  PagedCategoriesResponseSchema,
  PagedCategoryItemsResponseSchema,
  PagedDealItemVariationResponseSchema,
  PagedMenuDealGroupsResponseSchema,
  PagedMenuItemsResponseSchema,
  PagedMenuModifierGroupsResponseSchema,
  PagedVariationsResponseSchema,
  RestaurantETAsSchema,
  RestaurantFeesSchema,
  SearchResponseSchema,
  SearchWebResponseSchema,
  ServiceTimesSchema,
  UpdateOrderTimeRequestSchema,
  OrderTimeSchema,
  _401UnauthorizedResponseResponse,
  _403ForbiddenResponseResponse,
  _500ErrorResponseResponse,
} from '../components'

export const restaurantsHandler = new Hono()
  .get(
    '/restaurants/bylatlong',
    describeRoute({
      description: 'Provides details of all restaurants that deliver to the specified location',
      operationId: 'SearchByLocation',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Union([
                    SearchResponseSchema,
                    ExternalSearchResponseSchema,
                    SearchWebResponseSchema,
                  ]),
                ),
              ),
            },
          },
          description: 'OK',
          headers: {
            'cache-control': {
              description: 'Information about how the response can be cached.',
              schema: { type: 'string' },
            },
          },
        },
        '400': {
          content: {
            'application/json': {
              example: {
                Message: 'The request is invalid.',
                ModelState: { Longitude: ["The value 'nan' is not valid for Longitude."] },
              },
              schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))),
            },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              example: { message: 'No API key found in request' },
              schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))),
            },
          },
          description: 'Unauthorized',
        },
        '500': {
          content: {
            'application/json': {
              example: {
                ExceptionMessage: 'Object reference not set to an instance of an object.',
                ExceptionType: 'System.NullReferenceException',
                Message: 'An error has occurred.',
                StackTrace:
                  '   at JE.SearchOrchestrator.Controllers.Filters.CacheControlFilter.OnActionExecuted(HttpActionExecutedContext actionExecutedContext) in \\\\Mac\\Home\\Documents\\GitHub\\SearchOrchestrator\\src\\JE.SearchOrchestrator\\Controllers\\Filters\\CacheControlFilter.cs:line 18\r\n   at System.Web.Http.Filters.ActionFilterAttribute.OnActionExecutedAsync(HttpActionExecutedContext actionExecutedContext, CancellationToken cancellationToken)\r\n--- End of stack',
              },
              schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))),
            },
          },
          description: 'Server Error',
        },
      },
      summary: 'Get restaurants by location',
      tags: ['Restaurants', 'publicly-accessible'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          latitude: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          ).pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          ),
          longitude: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          ).pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          ),
          cuisine: Schema.optionalKey(Schema.String),
          restaurantName: Schema.optionalKey(Schema.String),
          brandName: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization: Schema.String,
          'accept-tenant': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/restaurants/bypostcode/:postcode',
    describeRoute({
      description: 'Provides details of restaurants that deliver to the specified postcode',
      operationId: 'SearchByPostcode',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Union([
                    SearchResponseSchema,
                    ExternalSearchResponseSchema,
                    SearchWebResponseSchema,
                  ]),
                ),
              ),
            },
          },
          description: 'OK',
          headers: {
            'cache-control': {
              description: 'Information about how the response can be cached.',
              schema: { type: 'string' },
            },
          },
        },
        '400': {
          content: {
            'application/json': {
              example: {
                Message: 'The request is invalid.',
                ModelState: { Postcode: ['Invalid Postcode.'] },
              },
              schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))),
            },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              example: { message: 'No API key found in request' },
              schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))),
            },
          },
          description: 'Unauthorized',
        },
        '500': {
          content: {
            'application/json': {
              example: {
                ExceptionMessage: 'Object reference not set to an instance of an object.',
                ExceptionType: 'System.NullReferenceException',
                Message: 'An error has occurred.',
                StackTrace:
                  '   at JE.SearchOrchestrator.Controllers.Filters.CacheControlFilter.OnActionExecuted(HttpActionExecutedContext actionExecutedContext) in \\\\Mac\\Home\\Documents\\GitHub\\SearchOrchestrator\\src\\JE.SearchOrchestrator\\Controllers\\Filters\\CacheControlFilter.cs:line 18\r\n   at System.Web.Http.Filters.ActionFilterAttribute.OnActionExecutedAsync(HttpActionExecutedContext actionExecutedContext, CancellationToken cancellationToken)\r\n--- End of stack',
              },
              schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))),
            },
          },
          description: 'Server Error',
        },
      },
      summary: 'Get restaurants by postcode',
      tags: ['Restaurants', 'publicly-accessible'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ postcode: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cuisine: Schema.optionalKey(Schema.String),
          restaurantName: Schema.optionalKey(Schema.String),
          brandName: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization: Schema.optionalKey(Schema.String),
          'accept-tenant': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/restaurants/driver/eta',
    describeRoute({
      description:
        'Set the average amount of time it will take a driver to collect a new order from a restaurant.',
      responses: {
        '202': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(IgnoredRestaurantIdsSchema)),
            },
          },
          description: 'Update will take effect shortly',
        },
        '400': {
          description:
            'There was something invalid in your request - check response body for details',
        },
      },
      summary: 'Set ETA for pickup',
      tags: ['Restaurants', 'publicly-accessible'],
    }),
    validator('json', Schema.toStandardSchemaV1(RestaurantETAsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/restaurants/:tenant/:restaurantId/catalogue',
    describeRoute({
      description: "Get details of the restaurant's product catalogue",
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(MenuBaseSchema)) },
          },
          description: 'Request succeeded.',
          headers: {
            'cache-control': {
              description: 'Information about how the response can be cached.',
              schema: { type: 'string' },
            },
          },
        },
        '404': {
          content: {
            'application/json': {
              example: {
                errors: [
                  {
                    description:
                      'Resource with identifier restaurantId:95224345321 for tenant:uk not found.',
                  },
                ],
                faultId: 'b39ae4c1-142f-4308-838d-1f01815e1cf1',
              },
              schema: resolver(Schema.toStandardSchemaV1(_4XXErrorSchemaSchema)),
            },
          },
          description: 'No product catalogue found for given tenant and restaurantId.',
        },
        '500': _500ErrorResponseResponse,
      },
      summary: 'Get product catalogue',
      tags: ['Restaurants', 'publicly-accessible'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ tenant: Schema.String, restaurantId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/restaurants/:tenant/:restaurantId/catalogue/availabilities',
    describeRoute({
      description: "Get all availabilities on the restaurant's menu",
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PagedAvailabilitiesResponseSchema)),
            },
          },
          description: 'Request succeeded.',
          headers: {
            'cache-control': {
              description: 'Information about how the response can be cached.',
              schema: { type: 'string' },
            },
          },
        },
        '400': {
          content: {
            'application/json': {
              example: {
                errors: [{ description: 'Invalid value 0 for parameter limit.' }],
                faultId: 'e21a9947-4352-449f-a4dc-5e69d57b0c5f',
              },
              schema: resolver(Schema.toStandardSchemaV1(_4XXErrorSchemaSchema)),
            },
          },
          description: 'Bad request.',
        },
        '404': {
          content: {
            'application/json': {
              example: {
                errors: [
                  {
                    description:
                      'Resource with identifier restaurantId:95224345321 for tenant:uk not found.',
                  },
                ],
                faultId: 'b39ae4c1-142f-4308-838d-1f01815e1cf1',
              },
              schema: resolver(Schema.toStandardSchemaV1(_4XXErrorSchemaSchema)),
            },
          },
          description: 'No availabilities found for given tenant and restaurantId.',
        },
        '500': _500ErrorResponseResponse,
      },
      summary: 'Get all availabilities',
      tags: ['Restaurants', 'publicly-accessible'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ tenant: Schema.String, restaurantId: Schema.String }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          after: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/restaurants/:tenant/:restaurantId/catalogue/categories',
    describeRoute({
      description: "Get all categories on the restaurant's menu",
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PagedCategoriesResponseSchema)),
            },
          },
          description: 'Request succeeded.',
          headers: {
            'cache-control': {
              description: 'Information about how the response can be cached.',
              schema: { type: 'string' },
            },
          },
        },
        '400': {
          content: {
            'application/json': {
              example: {
                errors: [{ description: 'Invalid value 0 for parameter limit.' }],
                faultId: 'e21a9947-4352-449f-a4dc-5e69d57b0c5f',
              },
              schema: resolver(Schema.toStandardSchemaV1(_4XXErrorSchemaSchema)),
            },
          },
          description: 'Bad request.',
        },
        '404': {
          content: {
            'application/json': {
              example: {
                errors: [
                  {
                    description:
                      'Resource with identifier restaurantId:95224345321 for tenant:uk not found.',
                  },
                ],
                faultId: 'b39ae4c1-142f-4308-838d-1f01815e1cf1',
              },
              schema: resolver(Schema.toStandardSchemaV1(_4XXErrorSchemaSchema)),
            },
          },
          description: 'No availabilities found for given tenant and restaurantId.',
        },
        '500': _500ErrorResponseResponse,
      },
      summary: 'Get all categories',
      tags: ['Restaurants', 'publicly-accessible'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ tenant: Schema.String, restaurantId: Schema.String }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          after: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/restaurants/:tenant/:restaurantId/catalogue/categories/:categoryId/items',
    describeRoute({
      description: 'Get all item IDs which are assigned to the specified category',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PagedCategoryItemsResponseSchema)),
            },
          },
          description: 'Request succeeded.',
          headers: {
            'cache-control': {
              description: 'Information about how the response can be cached.',
              schema: { type: 'string' },
            },
          },
        },
        '400': {
          content: {
            'application/json': {
              example: {
                errors: [{ description: 'Invalid value 0 for parameter limit.' }],
                faultId: 'e21a9947-4352-449f-a4dc-5e69d57b0c5f',
              },
              schema: resolver(Schema.toStandardSchemaV1(_4XXErrorSchemaSchema)),
            },
          },
          description: 'Bad request.',
        },
        '404': {
          content: {
            'application/json': {
              example: {
                errors: [
                  {
                    description:
                      'Resource with identifier restaurantId:95224345321 for tenant:uk not found.',
                  },
                ],
                faultId: 'b39ae4c1-142f-4308-838d-1f01815e1cf1',
              },
              schema: resolver(Schema.toStandardSchemaV1(_4XXErrorSchemaSchema)),
            },
          },
          description: 'No availabilities found for given tenant and restaurantId.',
        },
        '500': _500ErrorResponseResponse,
      },
      summary: 'Get all category item IDs',
      tags: ['Restaurants', 'publicly-accessible'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tenant: Schema.String,
          restaurantId: Schema.String,
          categoryId: Schema.String,
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          after: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/restaurants/:tenant/:restaurantId/catalogue/items',
    describeRoute({
      description: "Get all menu items on the restaurant's menu",
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PagedMenuItemsResponseSchema)),
            },
          },
          description: 'Request succeeded.',
          headers: {
            'cache-control': {
              description: 'Information about how the response can be cached.',
              schema: { type: 'string' },
            },
          },
        },
        '400': {
          content: {
            'application/json': {
              example: {
                errors: [{ description: 'Invalid value 0 for parameter limit.' }],
                faultId: 'e21a9947-4352-449f-a4dc-5e69d57b0c5f',
              },
              schema: resolver(Schema.toStandardSchemaV1(_4XXErrorSchemaSchema)),
            },
          },
          description: 'Bad request.',
        },
        '404': {
          content: {
            'application/json': {
              example: {
                errors: [
                  {
                    description:
                      'Resource with identifier restaurantId:95224345321 for tenant:uk not found.',
                  },
                ],
                faultId: 'b39ae4c1-142f-4308-838d-1f01815e1cf1',
              },
              schema: resolver(Schema.toStandardSchemaV1(_4XXErrorSchemaSchema)),
            },
          },
          description: 'No menu items found for given tenant and restaurantId.',
        },
        '500': _500ErrorResponseResponse,
      },
      summary: 'Get all menu items',
      tags: ['Restaurants', 'publicly-accessible'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ tenant: Schema.String, restaurantId: Schema.String }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          after: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/restaurants/:tenant/:restaurantId/catalogue/items/:itemId/dealgroups',
    describeRoute({
      description: 'Get all deal groups for the menu item with the provided ID',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PagedMenuDealGroupsResponseSchema)),
            },
          },
          description: 'Request succeeded.',
          headers: {
            'cache-control': {
              description: 'Information about how the response can be cached.',
              schema: { type: 'string' },
            },
          },
        },
        '400': {
          content: {
            'application/json': {
              example: {
                errors: [{ description: 'Invalid value 0 for parameter limit.' }],
                faultId: 'e21a9947-4352-449f-a4dc-5e69d57b0c5f',
              },
              schema: resolver(Schema.toStandardSchemaV1(_4XXErrorSchemaSchema)),
            },
          },
          description: 'Bad request.',
        },
        '404': {
          content: {
            'application/json': {
              example: {
                errors: [
                  {
                    description:
                      'Resource with identifier restaurantId:95224345321 for tenant:uk and itemId:534685 not found.',
                  },
                ],
                faultId: 'b39ae4c1-142f-4308-838d-1f01815e1cf1',
              },
              schema: resolver(Schema.toStandardSchemaV1(_4XXErrorSchemaSchema)),
            },
          },
          description: 'No deal groups found for given `tenant`, `restaurantId` and `itemId`.',
        },
        '500': _500ErrorResponseResponse,
      },
      summary: 'Get all menu item deal groups',
      tags: ['Restaurants', 'publicly-accessible'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tenant: Schema.String,
          restaurantId: Schema.String,
          itemId: Schema.String,
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          after: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/restaurants/:tenant/:restaurantId/catalogue/items/:itemId/dealgroups/:dealGroupId/dealitemvariations',
    describeRoute({
      description:
        'Get all deal item variations for the deal group with the specified ID, in the menu item with the specified ID',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PagedDealItemVariationResponseSchema)),
            },
          },
          description: 'Request succeeded.',
          headers: {
            'cache-control': {
              description: 'Information about how the response can be cached.',
              schema: { type: 'string' },
            },
          },
        },
        '400': {
          content: {
            'application/json': {
              example: {
                errors: [{ description: 'Invalid value 0 for parameter limit.' }],
                faultId: 'e21a9947-4352-449f-a4dc-5e69d57b0c5f',
              },
              schema: resolver(Schema.toStandardSchemaV1(_4XXErrorSchemaSchema)),
            },
          },
          description: 'Bad request.',
        },
        '404': {
          content: {
            'application/json': {
              example: {
                errors: [
                  {
                    description:
                      'Resource with identifier restaurantId:95224345321 for tenant:uk for itemId:534685 and dealGroupId:463847 not found.',
                  },
                ],
                faultId: 'b39ae4c1-142f-4308-838d-1f01815e1cf1',
              },
              schema: resolver(Schema.toStandardSchemaV1(_4XXErrorSchemaSchema)),
            },
          },
          description:
            'No deal item variations found for given `tenant`, `restaurantId`, `itemId` and `dealGroupId`.',
        },
        '500': _500ErrorResponseResponse,
      },
      summary: 'Get all deal item variations for a deal group',
      tags: ['Restaurants', 'publicly-accessible'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tenant: Schema.String,
          restaurantId: Schema.String,
          itemId: Schema.String,
          dealGroupId: Schema.String,
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          after: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/restaurants/:tenant/:restaurantId/catalogue/items/:itemId/modifiergroups',
    describeRoute({
      description: 'Get all modifier groups for the menu item with the provided ID',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PagedMenuModifierGroupsResponseSchema)),
            },
          },
          description: 'Request succeeded.',
          headers: {
            'cache-control': {
              description: 'Information about how the response can be cached.',
              schema: { type: 'string' },
            },
          },
        },
        '400': {
          content: {
            'application/json': {
              example: {
                errors: [{ description: 'Invalid value 0 for parameter limit.' }],
                faultId: 'e21a9947-4352-449f-a4dc-5e69d57b0c5f',
              },
              schema: resolver(Schema.toStandardSchemaV1(_4XXErrorSchemaSchema)),
            },
          },
          description: 'Bad request.',
        },
        '404': {
          content: {
            'application/json': {
              example: {
                errors: [
                  {
                    description:
                      'Resource with identifier restaurantId:95224345321 for tenant:uk and itemId:534685 not found.',
                  },
                ],
                faultId: 'b39ae4c1-142f-4308-838d-1f01815e1cf1',
              },
              schema: resolver(Schema.toStandardSchemaV1(_4XXErrorSchemaSchema)),
            },
          },
          description: 'No modifier groups found for given `tenant`, `restaurantId` and `itemId`.',
        },
        '500': _500ErrorResponseResponse,
      },
      summary: 'Get all menu item modifier groups',
      tags: ['Restaurants', 'publicly-accessible'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tenant: Schema.String,
          restaurantId: Schema.String,
          itemId: Schema.String,
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          after: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/restaurants/:tenant/:restaurantId/catalogue/items/:itemId/variations',
    describeRoute({
      description: 'Get all variations for the menu item with the provided ID',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PagedVariationsResponseSchema)),
            },
          },
          description: 'Request succeeded.',
          headers: {
            'cache-control': {
              description: 'Information about how the response can be cached.',
              schema: { type: 'string' },
            },
          },
        },
        '400': {
          content: {
            'application/json': {
              example: {
                errors: [{ description: 'Invalid value 0 for parameter limit.' }],
                faultId: 'e21a9947-4352-449f-a4dc-5e69d57b0c5f',
              },
              schema: resolver(Schema.toStandardSchemaV1(_4XXErrorSchemaSchema)),
            },
          },
          description: 'Bad request.',
        },
        '404': {
          content: {
            'application/json': {
              example: {
                errors: [
                  {
                    description:
                      'Resource with identifier restaurantId:95224345321 for tenant:uk and itemId:534685 not found.',
                  },
                ],
                faultId: 'b39ae4c1-142f-4308-838d-1f01815e1cf1',
              },
              schema: resolver(Schema.toStandardSchemaV1(_4XXErrorSchemaSchema)),
            },
          },
          description: 'No variations found for given `tenant`, `restaurantId` and `itemId`.',
        },
        '500': _500ErrorResponseResponse,
      },
      summary: 'Get all menu item variations',
      tags: ['Restaurants', 'publicly-accessible'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tenant: Schema.String,
          restaurantId: Schema.String,
          itemId: Schema.String,
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          after: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/restaurants/:tenant/:restaurantId/customerclaims',
    describeRoute({
      description: 'Provides claims for a given restaurant with optional filtering',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ClaimsResponseSchema)),
            },
          },
          description: 'Request succeeded',
          headers: {
            'Content-Type': {
              description: 'Content type of document including version',
              example: 'application/json;v=1',
              schema: { type: 'string' },
            },
            'cache-control': {
              description: 'Information about how the response can be cached',
              schema: { type: 'string' },
            },
          },
        },
        '400': {
          content: {
            'application/json': {
              example: {
                errors: [
                  { description: 'Bad Request. End date limiter should have date-time format.' },
                ],
                faultId: '25bbe062-c53d-4fbc-9d6c-3df6127b94fd',
                traceId: 'H3TKh4QSJUSwVBCBqEtkKw==',
              },
              schema: resolver(Schema.toStandardSchemaV1(_4XXErrorSchemaSchema)),
            },
          },
          description:
            'Bad Request. Returned if the request is invalid e.g. has incorrect date limiter format',
        },
        '401': _401UnauthorizedResponseResponse,
        '403': _403ForbiddenResponseResponse,
        '500': _500ErrorResponseResponse,
      },
      security: [{ Bearer: [] }],
      summary: 'Get claims',
      tags: ['Restaurant Claims', 'publicly-accessible'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ tenant: Schema.String, restaurantId: Schema.String }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fromDate: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
          ),
          toDate: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
          ),
          limit: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.NullOr(
                Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
                    Schema.isInt32(),
                    Schema.isGreaterThanOrEqualTo(1),
                    Schema.isLessThanOrEqualTo(100),
                  ),
              ),
            ),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
          offset: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0)),
                ),
              ),
            ),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ accept: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/restaurants/:tenant/:restaurantId/customerclaims/:id',
    describeRoute({
      description: 'Get information about a order claim',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(OrderClaimSchema)) },
          },
          description: 'Request succeeded',
          headers: {
            'Content-Type': {
              description: 'Content type of document including version',
              example: 'application/json;v=1',
              schema: { type: 'string' },
            },
            'cache-control': {
              description: 'Information about how the response can be cached.',
              schema: { type: 'string' },
            },
          },
        },
        '401': _401UnauthorizedResponseResponse,
        '403': _403ForbiddenResponseResponse,
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(_4XXErrorSchemaSchema)),
            },
          },
          description: 'Not Found. Claim could not be found',
        },
        '500': _500ErrorResponseResponse,
      },
      security: [{ Bearer: [] }],
      summary: 'Get order claim',
      tags: ['Restaurant Claims', 'publicly-accessible'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ tenant: Schema.String, restaurantId: Schema.String, id: Schema.String }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ accept: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/restaurants/:tenant/:restaurantId/customerclaims/:id/restaurantresponse',
    describeRoute({
      description:
        'Submit a restaurant response for the claim, where the restaurant can tell us if they accept or reject the claim',
      responses: {
        '201': { description: 'Request succeeded. Your response to the claim has been submitted' },
        '400': {
          content: {
            'application/json': {
              example: {
                errors: [
                  {
                    description: 'Bad Request. Incorrect decision',
                    errorCode: 'IncorrectDecision',
                  },
                  { description: 'Bad Request. Missing decision', errorCode: 'MissingDecision' },
                  {
                    description:
                      'Bad Request. The request you are sending is missing some items for the claim you are trying to resolve',
                    errorCode: 'MissingItems',
                  },
                ],
                faultId: '25bbe062-c53d-4fbc-9d6c-3df6127b94fd',
                traceId: 'H3TKh4QSJUSwVBCBqEtkKw==',
              },
              schema: resolver(Schema.toStandardSchemaV1(_4XXErrorSchemaSchema)),
            },
          },
          description:
            'Bad Request. Returned if the request is invalid e.g. decision value is incorrect',
        },
        '401': _401UnauthorizedResponseResponse,
        '403': _403ForbiddenResponseResponse,
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(_4XXErrorSchemaSchema)),
            },
          },
          description: 'Not Found. Claim could not be found',
        },
        '409': {
          content: {
            'application/json': {
              example: {
                errors: [
                  {
                    description: 'The claim you are attempting to resolve is has been resolved',
                    errorCode: 'AlreadyResolved',
                  },
                ],
                faultId: '25bbe062-c53d-4fbc-9d6c-3df6127b94fd',
                traceId: 'H3TKh4QSJUSwVBCBqEtkKw==',
              },
              schema: resolver(Schema.toStandardSchemaV1(_4XXErrorSchemaSchema)),
            },
          },
          description: 'Conflict. The claim you are attempting to resolve is has been resolved',
        },
        '422': {
          content: {
            'application/json': {
              example: {
                errors: [
                  {
                    description:
                      'The claim you are attempting to update does not contain the items from the request',
                    errorCode: 'WrongItems',
                  },
                ],
                faultId: '25bbe062-c53d-4fbc-9d6c-3df6127b94fd',
                traceId: 'H3TKh4QSJUSwVBCBqEtkKw==',
              },
              schema: resolver(Schema.toStandardSchemaV1(_4XXErrorSchemaSchema)),
            },
          },
          description:
            'Unprocessable. The claim you are attempting to update does not contain the items from the request',
        },
        '500': _500ErrorResponseResponse,
      },
      security: [{ Bearer: [] }],
      summary: 'Submit a restaurant response for the claim',
      tags: ['Restaurant Claims', 'publicly-accessible'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ tenant: Schema.String, restaurantId: Schema.String, id: Schema.String }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'content-type': Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(OrderClaimRestaurantResponseSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/restaurants/:tenant/:restaurantId/customerclaims/:id/restaurantresponse/justification',
    describeRoute({
      description: 'Add reason and optional comments in case of rejection of order claim',
      responses: {
        '204': { description: 'Request succeeded. Justification was successfully submitted' },
        '400': {
          content: {
            'application/json': {
              example: {
                errors: [
                  { description: "Bad Request. Reason doesn't match any of the predefined values" },
                ],
                faultId: '25bbe062-c53d-4fbc-9d6c-3df6127b94fd',
                traceId: 'H3TKh4QSJUSwVBCBqEtkKw==',
              },
              schema: resolver(Schema.toStandardSchemaV1(_4XXErrorSchemaSchema)),
            },
          },
          description:
            "Bad Request. Returned if the request is invalid e.g. reason doesn't match any of the predefined values",
        },
        '401': _401UnauthorizedResponseResponse,
        '403': _403ForbiddenResponseResponse,
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(_4XXErrorSchemaSchema)),
            },
          },
          description: 'Not Found. Claim could not be found',
        },
        '409': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(_4XXErrorSchemaSchema)),
            },
          },
          description:
            'Conflict. The claim you are attempting to update is older than the current claim. Fetch the last copy of the entity and try the request again.',
        },
        '500': _500ErrorResponseResponse,
      },
      security: [{ Bearer: [] }],
      summary: 'Add reason and comments to the response',
      tags: ['Restaurant Claims', 'publicly-accessible'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ tenant: Schema.String, restaurantId: Schema.String, id: Schema.String }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'content-type': Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(JustificationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/restaurants/:tenant/:restaurantId/fees',
    describeRoute({
      description: 'Get the fees currently applied to a restaurant in a particular tenant',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                bagFee: {
                  description: 'A charge for bags in delivery',
                  serviceTypes: {
                    collection: { amount: 5 },
                    default: { amount: 0 },
                    delivery: { amount: 10 },
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(RestaurantFeesSchema)),
            },
          },
          description: 'Success',
          headers: {
            'cache-control': {
              description:
                'Information about how the response can be cached. (No caching will be applied)',
              schema: { enum: ['no-store'], type: 'string' },
            },
          },
        },
        '400': {
          content: {
            'application/json': {
              example: {
                errors: [
                  {
                    description: 'The supplied tenant is not supported',
                    errorCode: 'UnsupportedTenant',
                  },
                ],
                faultId: '72d7036d-990a-4f84-9efa-ef5f40f6044b',
                traceId: '0HLOCKDKQPKIU',
              },
              schema: resolver(Schema.toStandardSchemaV1(_4XXErrorSchemaSchema)),
            },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              example: {
                errors: [{ description: 'Authorization required', errorCode: 'Unauthorized' }],
                faultId: '72d7036d-990a-4f84-9efa-ef5f40f6044b',
                traceId: '0HLOCKDKQPKIU',
              },
              schema: resolver(Schema.toStandardSchemaV1(_4XXErrorSchemaSchema)),
            },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': {
              example: {
                errors: [
                  {
                    description: 'You do not have permission to access this resource',
                    errorCode: 'Forbidden',
                  },
                ],
                faultId: '72d7036d-990a-4f84-9efa-ef5f40f6044b',
                traceId: '0HLOCKDKQPKIU',
              },
              schema: resolver(Schema.toStandardSchemaV1(_4XXErrorSchemaSchema)),
            },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': {
              example: {
                errors: [
                  {
                    description: 'The requested resource does not exist on this server',
                    errorCode: 'NotFound',
                  },
                ],
                faultId: '72d7036d-990a-4f84-9efa-ef5f40f6044b',
                traceId: '0HLOCKDKQPKIU',
              },
              schema: resolver(Schema.toStandardSchemaV1(_4XXErrorSchemaSchema)),
            },
          },
          description: 'Not Found',
        },
        '500': _500ErrorResponseResponse,
      },
      security: [{ Bearer: [] }],
      summary: 'Get Restaurant Fees',
      tags: ['Restaurants', 'publicly-accessible'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ tenant: Schema.String, restaurantId: Schema.String }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'user-agent': Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/restaurants/:tenant/:restaurantId/fees',
    describeRoute({
      description: 'Creates or Updates the fees for a restaurant in a particular tenant',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                bagFee: {
                  description: 'A charge for bags in delivery',
                  serviceTypes: {
                    collection: { amount: 5 },
                    default: { amount: 0 },
                    delivery: { amount: 10 },
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(RestaurantFeesSchema)),
            },
          },
          description: 'Success',
          headers: {
            'cache-control': {
              description:
                'Information about how the response can be cached. (No caching will be applied)',
              schema: { enum: ['no-store'], type: 'string' },
            },
          },
        },
        '400': {
          content: {
            'application/json': {
              example: {
                errors: [
                  {
                    description: 'The supplied tenant is not supported',
                    errorCode: 'UnsupportedTenant',
                  },
                ],
                faultId: '72d7036d-990a-4f84-9efa-ef5f40f6044b',
                traceId: '0HLOCKDKQPKIU',
              },
              schema: resolver(Schema.toStandardSchemaV1(_4XXErrorSchemaSchema)),
            },
          },
          description: 'Bad Request',
        },
        '401': {
          content: {
            'application/json': {
              example: {
                errors: [{ description: 'Authorization required', errorCode: 'Unauthorized' }],
                faultId: '72d7036d-990a-4f84-9efa-ef5f40f6044b',
                traceId: '0HLOCKDKQPKIU',
              },
              schema: resolver(Schema.toStandardSchemaV1(_4XXErrorSchemaSchema)),
            },
          },
          description: 'Unauthorized',
        },
        '403': {
          content: {
            'application/json': {
              example: {
                errors: [
                  {
                    description: 'You do not have permission to access this resource',
                    errorCode: 'Forbidden',
                  },
                ],
                faultId: '72d7036d-990a-4f84-9efa-ef5f40f6044b',
                traceId: '0HLOCKDKQPKIU',
              },
              schema: resolver(Schema.toStandardSchemaV1(_4XXErrorSchemaSchema)),
            },
          },
          description: 'Forbidden',
        },
        '404': {
          content: {
            'application/json': {
              example: {
                errors: [
                  {
                    description: 'The requested resource does not exist on this server',
                    errorCode: 'NotFound',
                  },
                ],
                faultId: '72d7036d-990a-4f84-9efa-ef5f40f6044b',
                traceId: '0HLOCKDKQPKIU',
              },
              schema: resolver(Schema.toStandardSchemaV1(_4XXErrorSchemaSchema)),
            },
          },
          description: 'Not Found',
        },
        '500': _500ErrorResponseResponse,
      },
      security: [{ Bearer: [] }],
      summary: 'Create or Update Restaurant Fees',
      tags: ['Restaurants', 'publicly-accessible'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ tenant: Schema.String, restaurantId: Schema.String }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'user-agent': Schema.optionalKey(Schema.String) })),
    ),
    validator('json', Schema.toStandardSchemaV1(RestaurantFeesSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/restaurants/:tenant/:restaurantId/menu',
    describeRoute({
      description:
        'The endpoint will return a 301 redirect containing a URL that will grant access to the Menu file. The URL will only be available for a short period of time. The Menu file will be a single document containing the information that Just Eat has and uses to display the Menu on our customer clients. This will include a collection of items, a collection of Categories and a collection of Availabilities for when the items are available. Partners will be able to retrieve the Menu for any Restaurants that they currently manage.',
      responses: {
        '301': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(MenuSchema)) },
          },
          description:
            'Temporary Redirect. The redirect will contain the signed URL that the client needs to access the resource',
        },
        '400': {
          description: 'Bad Request. We were unable to process the request due to data you sent us',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ConsumerErrorResponseSchema)),
            },
          },
          description: 'Server Error',
        },
      },
      summary: "Get the latest version of the restaurant's full menu",
      tags: ['Restaurants', 'publicly-accessible'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ tenant: Schema.String, restaurantId: Schema.String }),
      ),
    ),
    validator('header', Schema.toStandardSchemaV1(Schema.Struct({ authorization: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/restaurants/:tenant/:restaurantId/menu',
    describeRoute({
      description:
        'This will begin an asynchronous process that will lead to that menu becoming live on the Just Eat platform',
      operationId: 'putMenuForIngestion',
      responses: {
        '202': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(MenuIngestionResponseSchema)),
            },
          },
          description: 'Accepted',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(_4XXErrorSchemaSchema)),
            },
          },
          description: 'Bad Request',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ConsumerErrorResponseSchema)),
            },
          },
          description: 'Server Error',
        },
      },
      summary: 'Create or update a menu',
      tags: ['Restaurants', 'publicly-accessible'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ tenant: Schema.String, restaurantId: Schema.String }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization: Schema.String,
          'content-type': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(MenuSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/restaurants/:tenant/:restaurantId/ordertimes',
    describeRoute({
      description: 'Get list of the delivery and collection lead times supplied by the restaurant',
      operationId: 'GetOrderTimes',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: [
                {
                  dayOfWeek: 'Sunday',
                  lowerBoundMinutes: 35,
                  serviceType: 'Delivery',
                  upperBoundMinutes: 50,
                },
                {
                  dayOfWeek: 'Monday',
                  lowerBoundMinutes: 35,
                  serviceType: 'Delivery',
                  upperBoundMinutes: 50,
                },
                {
                  dayOfWeek: 'Tuesday',
                  lowerBoundMinutes: 35,
                  serviceType: 'Delivery',
                  upperBoundMinutes: 50,
                },
                {
                  dayOfWeek: 'Wednesday',
                  lowerBoundMinutes: 35,
                  serviceType: 'Delivery',
                  upperBoundMinutes: 50,
                },
                {
                  dayOfWeek: 'Thursday',
                  lowerBoundMinutes: 35,
                  serviceType: 'Delivery',
                  upperBoundMinutes: 50,
                },
                {
                  dayOfWeek: 'Friday',
                  lowerBoundMinutes: 35,
                  serviceType: 'Delivery',
                  upperBoundMinutes: 50,
                },
                {
                  dayOfWeek: 'Saturday',
                  lowerBoundMinutes: 35,
                  serviceType: 'Delivery',
                  upperBoundMinutes: 50,
                },
                {
                  dayOfWeek: 'Sunday',
                  lowerBoundMinutes: 35,
                  serviceType: 'Collection',
                  upperBoundMinutes: 50,
                },
                {
                  dayOfWeek: 'Monday',
                  lowerBoundMinutes: 35,
                  serviceType: 'Collection',
                  upperBoundMinutes: 50,
                },
                {
                  dayOfWeek: 'Tuesday',
                  lowerBoundMinutes: 35,
                  serviceType: 'Collection',
                  upperBoundMinutes: 50,
                },
                {
                  dayOfWeek: 'Wednesday',
                  lowerBoundMinutes: 35,
                  serviceType: 'Collection',
                  upperBoundMinutes: 50,
                },
                {
                  dayOfWeek: 'Thursday',
                  lowerBoundMinutes: 35,
                  serviceType: 'Collection',
                  upperBoundMinutes: 50,
                },
                {
                  dayOfWeek: 'Friday',
                  lowerBoundMinutes: 35,
                  serviceType: 'Collection',
                  upperBoundMinutes: 50,
                },
                {
                  dayOfWeek: 'Saturday',
                  lowerBoundMinutes: 35,
                  serviceType: 'Collection',
                  upperBoundMinutes: 50,
                },
              ],
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Array(OrderTimeSchema).check(Schema.isMaxLength(14), Schema.isUnique()),
                ),
              ),
            },
          },
          description: 'Success',
          headers: {
            'cache-control': {
              description: 'Information about how the response can be cached.',
              schema: { type: 'string' },
            },
          },
        },
        '401': _401UnauthorizedResponseResponse,
        '403': {
          content: {
            'application/json': {
              example: {
                errors: [
                  {
                    description:
                      'The restaurant still uses deprecated approach of Lunch and Night menus',
                    errorCode: 'Forbidden',
                  },
                ],
                faultId: '25bbe062-c53d-4fbc-9d6c-3df6127b94fd',
                traceId: 'H3TKh4QSJUSwVBCBqEtkKw==',
              },
              schema: resolver(Schema.toStandardSchemaV1(_4XXErrorSchemaSchema)),
            },
          },
          description:
            'Forbidden - the restaurant still uses deprecated approach of Lunch and Night menus',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(_500ErrorSchemaSchema)),
            },
          },
          description: 'Internal Server Error',
        },
      },
      summary: "Get the restaurant's delivery and collection lead times",
      tags: ['publicly-accessible', 'Restaurant OrderTimes'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ tenant: Schema.String, restaurantId: Schema.String }),
      ),
    ),
    validator('header', Schema.toStandardSchemaV1(Schema.Struct({ authorization: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/restaurants/:tenant/:restaurantId/ordertimes/:dayOfWeek/:serviceType',
    describeRoute({
      description: "Update the restaurant's delivery and collection lead times",
      operationId: 'UpdateOrderTime',
      responses: {
        '204': { description: 'Success' },
        '400': {
          content: {
            'application/json': {
              example: {
                errors: [{ description: 'Bad Request', errorCode: 'ERR400' }],
                faultId: '25bbe062-c53d-4fbc-9d6c-3df6127b94fd',
                traceId: 'H3TKh4QSJUSwVBCBqEtkKw==',
              },
              schema: resolver(Schema.toStandardSchemaV1(_4XXErrorSchemaSchema)),
            },
          },
          description: 'Bad Request',
        },
        '401': _401UnauthorizedResponseResponse,
        '403': _403ForbiddenResponseResponse,
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(_500ErrorSchemaSchema)),
            },
          },
          description: 'Internal Server Error',
        },
      },
      summary: "Update the restaurant's delivery and collection lead times",
      tags: ['publicly-accessible', 'Restaurant OrderTimes'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tenant: Schema.String,
          restaurantId: Schema.String,
          dayOfWeek: Schema.Literals([
            'Sunday',
            'Monday',
            'Tuesday',
            'Wednesday',
            'Thursday',
            'Friday',
            'Saturday',
          ]),
          serviceType: Schema.Literals(['Delivery', 'Collection']),
        }),
      ),
    ),
    validator('header', Schema.toStandardSchemaV1(Schema.Struct({ authorization: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(UpdateOrderTimeRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/restaurants/:tenant/:restaurantId/servicetimes',
    describeRoute({
      description:
        'Gets the service times (the weekly times at which a restaurant is in service for delivery or collection) for a restaurant',
      operationId: 'getRestaurantServiceTimes',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceTimesSchema)) },
          },
          description: "The restaurant's service times",
          headers: {
            'cache-control': {
              description: 'Information about how the response can be cached.',
              schema: { type: 'string' },
            },
          },
        },
        '403': { description: 'Forbidden' },
        '404': {
          content: {
            'application/json': {
              example: {
                errors: [{ description: 'Order not found', errorCode: 'ERR1234' }],
                faultId: '25bbe062-c53d-4fbc-9d6c-3df6127b94fd',
                traceId: 'H3TKh4QSJUSwVBCBqEtkKw==',
              },
              schema: resolver(Schema.toStandardSchemaV1(_4XXErrorSchemaSchema)),
            },
          },
          description: 'Not found',
        },
        '500': _500ErrorResponseResponse,
      },
      summary: 'Get service times',
      tags: ['Restaurants', 'publicly-accessible'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ tenant: Schema.String, restaurantId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/restaurants/:tenant/:restaurantId/servicetimes',
    describeRoute({
      description:
        'Creates or updates the service times (the weekly times at which a restaurant is in service for delivery or collection) for a restaurant',
      operationId: 'putRestaurantServiceTimes',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ServiceTimesSchema)) },
          },
          description: 'The new service times',
          headers: {
            'cache-control': {
              description: 'Information about how the response can be cached.',
              schema: { type: 'string' },
            },
          },
        },
        '400': {
          content: {
            'application/json': {
              example: {
                errors: [
                  {
                    description: 'The value of "end" must be greater than "start", or "00:00:00"',
                    errorCode: 'ERR1234',
                  },
                ],
                faultId: '25bbe062-c53d-4fbc-9d6c-3df6127b94fd',
                traceId: 'H3TKh4QSJUSwVBCBqEtkKw==',
              },
              schema: resolver(Schema.toStandardSchemaV1(_4XXErrorSchemaSchema)),
            },
          },
          description: 'Bad request',
        },
        '403': { description: 'Forbidden' },
        '500': _500ErrorResponseResponse,
      },
      summary: 'Create or update service times',
      tags: ['Restaurants', 'publicly-accessible'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ tenant: Schema.String, restaurantId: Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ServiceTimesSchema)),
    (c) => { throw new Error('Not implemented') },
  )
