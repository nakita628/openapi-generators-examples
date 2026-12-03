import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  CategoryInfoSchema,
  CategoryMetricsSchema,
  CategorySubscriptionInfoSchema,
  ErrorResponseContentSchema,
} from '../components'

export const categoriesHandler = new Hono()
  .get(
    '/categories/images',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(Schema.String))),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(Schema.String))),
            },
            'text/plain': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(Schema.String))),
            },
          },
          description: 'Returns the alert categories.',
        },
        '204': { description: 'Request was canceled.' },
        '403': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/plain': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
          },
          description: 'If you have no permission to access the resource.',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/plain': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
          },
          description: 'No categories were found.',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/plain': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
          },
          description: 'Internal general error occured.',
        },
      },
      summary:
        'Gets the names of all alert category images.\r\nYou can get the image by going to account.signl4.com/images/alerts/categoryImageName.svg',
      tags: ['Categories'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/categories/:teamId',
    describeRoute({
      description:
        'Sample Request:\r\n            \r\n    GET /categories/cbb70402-1359-477f-ac92-0171cf2b5ff7',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(CategoryInfoSchema))),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(CategoryInfoSchema))),
            },
            'text/plain': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(CategoryInfoSchema))),
            },
          },
          description: 'Returns the category infos',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/plain': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
          },
          description: 'If the input is not valid',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/plain': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
          },
          description: 'If you have no permission to access this resource',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/plain': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
          },
          description: 'If the resource was not found',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/plain': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
          },
          description: 'If any server side errors occur',
        },
      },
      summary: 'Get all categories',
      tags: ['Categories'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ teamId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/categories/:teamId',
    describeRoute({
      description:
        'Sample Request:\r\n            \r\n    POST /categories/cbb70402-1359-477f-ac92-0171cf2b5ff7\r\n    {\r\n        "name": "Water",\r\n        "imageName": "water.svg",\r\n        "color": "#0000cc",\r\n        "keywordMatching": "Any",\r\n        "keywords": [\r\n            {\r\n                "value": "H2O"\r\n            },\r\n            {\r\n                "value": "Water"\r\n            }\r\n        ]\r\n    }',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(CategoryInfoSchema)) },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(CategoryInfoSchema)) },
            'text/plain': { schema: resolver(Schema.toStandardSchemaV1(CategoryInfoSchema)) },
          },
          description: 'Returns the newly created category',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/plain': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
          },
          description: 'If the input is not valid',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/plain': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
          },
          description: 'If you have no permission to access this resource',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/plain': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
          },
          description: 'If the resource was not found',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/plain': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
          },
          description: 'If any server side errors occur',
        },
      },
      summary: 'Create a new category',
      tags: ['Categories'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ teamId: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(CategoryInfoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/categories/:teamId/metrics',
    describeRoute({
      description:
        'Sample Request:\r\n            \r\n    GET /categories/cbb70402-1359-477f-ac92-0171cf2b5ff7/metrics',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(CategoryMetricsSchema))),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(CategoryMetricsSchema))),
            },
            'text/plain': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(CategoryMetricsSchema))),
            },
          },
          description: 'Returns a list of category metrics',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/plain': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
          },
          description: 'If the input is not valid',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/plain': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
          },
          description: 'If you have no permission to access this resource',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/plain': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
          },
          description: 'If the resource was not found',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/plain': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
          },
          description: 'If any server side errors occur',
        },
      },
      summary: 'Get metrics for all categories',
      tags: ['Categories'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ teamId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/categories/:teamId/:categoryId',
    describeRoute({
      description:
        'Sample Request:\r\n            \r\n    GET /categories/cbb70402-1359-477f-ac92-0171cf2b5ff7/c0054336-cd89-4abf-882d-ba69b5adb25e',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(CategoryInfoSchema)) },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(CategoryInfoSchema)) },
            'text/plain': { schema: resolver(Schema.toStandardSchemaV1(CategoryInfoSchema)) },
          },
          description: 'Returns the category details',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/plain': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
          },
          description: 'If the input is not valid',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/plain': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
          },
          description: 'If you have no permission to access this resource',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/plain': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
          },
          description: 'If the resource was not found',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/plain': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
          },
          description: 'If any server side errors occur',
        },
      },
      summary: 'Get a specific category',
      tags: ['Categories'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ teamId: Schema.String, categoryId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/categories/:teamId/:categoryId',
    describeRoute({
      description:
        'Sample Request:\r\n            \r\n    PUT /categories/cbb70402-1359-477f-ac92-0171cf2b5ff7/c0054336-cd89-4abf-882d-ba69b5adb25e\r\n    {\r\n        "name": "Water-Updated",\r\n        "imageName": "water.svg",\r\n        "color": "#0000cc",\r\n        "keywordMatching": "All",\r\n        "keywords": [\r\n            {\r\n                "value": "H2O"\r\n            },\r\n            {\r\n                "value": "Water"\r\n            },\r\n            {\r\n                "value": "Wet"\r\n            }\r\n        ]\r\n    }',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(CategoryInfoSchema)) },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(CategoryInfoSchema)) },
            'text/plain': { schema: resolver(Schema.toStandardSchemaV1(CategoryInfoSchema)) },
          },
          description: 'Returns the updated category',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/plain': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
          },
          description: 'If the input is not valid',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/plain': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
          },
          description: 'If you have no permission to access this resource',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/plain': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
          },
          description: 'If the resource was not found',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/plain': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
          },
          description: 'If any server side errors occur',
        },
      },
      summary: 'Update an existing category',
      tags: ['Categories'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ teamId: Schema.String, categoryId: Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(CategoryInfoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/categories/:teamId/:categoryId',
    describeRoute({
      description:
        'Sample Request:\r\n            \r\n    DELETE /categories/cbb70402-1359-477f-ac92-0171cf2b5ff7/c0054336-cd89-4abf-882d-ba69b5adb25e',
      responses: {
        '200': { description: 'If the delete operation was successful' },
        '204': { description: 'Success' },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/plain': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
          },
          description: 'If the input is not valid',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/plain': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
          },
          description: 'If you have no permission to access this resource',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/plain': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
          },
          description: 'If the resource was not found',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/plain': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
          },
          description: 'If any server side errors occur',
        },
      },
      summary: 'Delete an existing category',
      tags: ['Categories'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ teamId: Schema.String, categoryId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/categories/:teamId/:categoryId/metrics',
    describeRoute({
      description:
        'Sample Request:\r\n            \r\n    GET /categories/cbb70402-1359-477f-ac92-0171cf2b5ff7/c0054336-cd89-4abf-882d-ba69b5adb25e/metrics',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CategoryMetricsSchema)),
            },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(CategoryMetricsSchema)) },
            'text/plain': { schema: resolver(Schema.toStandardSchemaV1(CategoryMetricsSchema)) },
          },
          description: 'Returns the category metrics',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/plain': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
          },
          description: 'If the input is not valid',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/plain': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
          },
          description: 'If you have no permission to access this resource',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/plain': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
          },
          description: 'If the resource was not found',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/plain': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
          },
          description: 'If any server side errors occur',
        },
      },
      summary: 'Get metrics for a specific category',
      tags: ['Categories'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ teamId: Schema.String, categoryId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/categories/:teamId/:categoryId/subscriptions',
    describeRoute({
      description:
        'Sample Request:\r\n            \r\n    GET /categories/cbb70402-1359-477f-ac92-0171cf2b5ff7/c0054336-cd89-4abf-882d-ba69b5adb25e/subscriptions\r\n    {\r\n    }',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(CategorySubscriptionInfoSchema)),
              ),
            },
            'text/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(CategorySubscriptionInfoSchema)),
              ),
            },
            'text/plain': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(CategorySubscriptionInfoSchema)),
              ),
            },
          },
          description: 'Returns the category subscriptions',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/plain': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
          },
          description: 'If the input is not valid',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/plain': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
          },
          description: 'If you have no permission to access this resource',
        },
        '404': { description: 'If the resource was not found' },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/plain': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
          },
          description: 'If any server side errors occur',
        },
      },
      summary: 'Get category subscriptions',
      tags: ['Categories'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ teamId: Schema.String, categoryId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/categories/:teamId/:categoryId/subscriptions',
    describeRoute({
      description:
        'Sample Request:\r\n            \r\n    POST /categories/cbb70402-1359-477f-ac92-0171cf2b5ff7/c0054336-cd89-4abf-882d-ba69b5adb25e/subscriptions\r\n    {\r\n    }',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(CategorySubscriptionInfoSchema)),
              ),
            },
            'text/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(CategorySubscriptionInfoSchema)),
              ),
            },
            'text/plain': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(CategorySubscriptionInfoSchema)),
              ),
            },
          },
          description: 'Returns the updated category subscriptions',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/plain': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
          },
          description: 'If the input is not valid',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/plain': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
          },
          description: 'If you have no permission to access this resource',
        },
        '404': { description: 'If the resource was not found' },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/plain': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
          },
          description: 'If any server side errors occur',
        },
      },
      summary: 'Set category subscriptions',
      tags: ['Categories'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ teamId: Schema.String, categoryId: Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(Schema.Array(CategorySubscriptionInfoSchema))),
    (c) => { throw new Error('Not implemented') },
  )
