import { Elysia, t } from 'elysia'
import {
  CategoryAugmentationSchema,
  CategoryAugmentationTypeSchema,
  CategoryInfoSchema,
  CategoryInfoOptionsSchema,
  CategoryMetricsSchema,
  CategorySubscriptionInfoSchema,
  CategorySubscriptionStatusSchema,
  ErrorResponseContentSchema,
  ErrorResponseContentBaseSchema,
  KeywordMatchingTypeSchema,
} from '../../components/schemas'
import { CategoriesModel } from './model'

export const categories = new Elysia()
  .model({
    CategoryAugmentation: CategoryAugmentationSchema,
    CategoryAugmentationType: CategoryAugmentationTypeSchema,
    CategoryInfo: CategoryInfoSchema,
    CategoryInfoOptions: CategoryInfoOptionsSchema,
    CategoryMetrics: CategoryMetricsSchema,
    CategorySubscriptionInfo: CategorySubscriptionInfoSchema,
    CategorySubscriptionStatus: CategorySubscriptionStatusSchema,
    ErrorResponseContent: ErrorResponseContentSchema,
    ErrorResponseContentBase: ErrorResponseContentBaseSchema,
    KeywordMatchingType: KeywordMatchingTypeSchema,
  })
  .get('/categories/images', () => { throw new Error('Not implemented') }, {
    response: {
      200: CategoriesModel.getCategoriesImagesResponse200,
      204: t.Void(),
      403: 'ErrorResponseContent',
      404: 'ErrorResponseContent',
      500: 'ErrorResponseContent',
    },
    detail: {
      tags: ['Categories'],
      summary:
        'Gets the names of all alert category images.\r\nYou can get the image by going to account.signl4.com/images/alerts/categoryImageName.svg',
      operationId: 'getCategoriesImages',
    },
  })
  .get('/categories/:teamId', ({ params }) => { throw new Error('Not implemented') }, {
    params: CategoriesModel.getCategoriesByTeamIdParams,
    response: {
      200: CategoriesModel.getCategoriesByTeamIdResponse200,
      400: 'ErrorResponseContent',
      403: 'ErrorResponseContent',
      404: 'ErrorResponseContent',
      500: 'ErrorResponseContent',
    },
    detail: {
      tags: ['Categories'],
      summary: 'Get all categories',
      description:
        'Sample Request:\r\n            \r\n    GET /categories/cbb70402-1359-477f-ac92-0171cf2b5ff7',
      operationId: 'getCategoriesByTeamId',
    },
  })
  .post('/categories/:teamId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: CategoriesModel.postCategoriesByTeamIdParams,
    body: 'CategoryInfo',
    response: {
      201: 'CategoryInfo',
      400: 'ErrorResponseContent',
      403: 'ErrorResponseContent',
      404: 'ErrorResponseContent',
      500: 'ErrorResponseContent',
    },
    detail: {
      tags: ['Categories'],
      summary: 'Create a new category',
      description:
        'Sample Request:\r\n            \r\n    POST /categories/cbb70402-1359-477f-ac92-0171cf2b5ff7\r\n    {\r\n        "name": "Water",\r\n        "imageName": "water.svg",\r\n        "color": "#0000cc",\r\n        "keywordMatching": "Any",\r\n        "keywords": [\r\n            {\r\n                "value": "H2O"\r\n            },\r\n            {\r\n                "value": "Water"\r\n            }\r\n        ]\r\n    }',
      operationId: 'postCategoriesByTeamId',
    },
  })
  .get('/categories/:teamId/metrics', ({ params }) => { throw new Error('Not implemented') }, {
    params: CategoriesModel.getCategoriesByTeamIdMetricsParams,
    response: {
      200: CategoriesModel.getCategoriesByTeamIdMetricsResponse200,
      400: 'ErrorResponseContent',
      403: 'ErrorResponseContent',
      404: 'ErrorResponseContent',
      500: 'ErrorResponseContent',
    },
    detail: {
      tags: ['Categories'],
      summary: 'Get metrics for all categories',
      description:
        'Sample Request:\r\n            \r\n    GET /categories/cbb70402-1359-477f-ac92-0171cf2b5ff7/metrics',
      operationId: 'getCategoriesByTeamIdMetrics',
    },
  })
  .get('/categories/:teamId/:categoryId', ({ params }) => { throw new Error('Not implemented') }, {
    params: CategoriesModel.getCategoriesByTeamIdByCategoryIdParams,
    response: {
      200: 'CategoryInfo',
      400: 'ErrorResponseContent',
      403: 'ErrorResponseContent',
      404: 'ErrorResponseContent',
      500: 'ErrorResponseContent',
    },
    detail: {
      tags: ['Categories'],
      summary: 'Get a specific category',
      description:
        'Sample Request:\r\n            \r\n    GET /categories/cbb70402-1359-477f-ac92-0171cf2b5ff7/c0054336-cd89-4abf-882d-ba69b5adb25e',
      operationId: 'getCategoriesByTeamIdByCategoryId',
    },
  })
  .put('/categories/:teamId/:categoryId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: CategoriesModel.putCategoriesByTeamIdByCategoryIdParams,
    body: 'CategoryInfo',
    response: {
      200: 'CategoryInfo',
      400: 'ErrorResponseContent',
      403: 'ErrorResponseContent',
      404: 'ErrorResponseContent',
      500: 'ErrorResponseContent',
    },
    detail: {
      tags: ['Categories'],
      summary: 'Update an existing category',
      description:
        'Sample Request:\r\n            \r\n    PUT /categories/cbb70402-1359-477f-ac92-0171cf2b5ff7/c0054336-cd89-4abf-882d-ba69b5adb25e\r\n    {\r\n        "name": "Water-Updated",\r\n        "imageName": "water.svg",\r\n        "color": "#0000cc",\r\n        "keywordMatching": "All",\r\n        "keywords": [\r\n            {\r\n                "value": "H2O"\r\n            },\r\n            {\r\n                "value": "Water"\r\n            },\r\n            {\r\n                "value": "Wet"\r\n            }\r\n        ]\r\n    }',
      operationId: 'putCategoriesByTeamIdByCategoryId',
    },
  })
  .delete('/categories/:teamId/:categoryId', ({ params }) => { throw new Error('Not implemented') }, {
    params: CategoriesModel.deleteCategoriesByTeamIdByCategoryIdParams,
    response: {
      200: t.Void(),
      204: t.Void(),
      400: 'ErrorResponseContent',
      403: 'ErrorResponseContent',
      404: 'ErrorResponseContent',
      500: 'ErrorResponseContent',
    },
    detail: {
      tags: ['Categories'],
      summary: 'Delete an existing category',
      description:
        'Sample Request:\r\n            \r\n    DELETE /categories/cbb70402-1359-477f-ac92-0171cf2b5ff7/c0054336-cd89-4abf-882d-ba69b5adb25e',
      operationId: 'deleteCategoriesByTeamIdByCategoryId',
    },
  })
  .get('/categories/:teamId/:categoryId/metrics', ({ params }) => { throw new Error('Not implemented') }, {
    params: CategoriesModel.getCategoriesByTeamIdByCategoryIdMetricsParams,
    response: {
      200: 'CategoryMetrics',
      400: 'ErrorResponseContent',
      403: 'ErrorResponseContent',
      404: 'ErrorResponseContent',
      500: 'ErrorResponseContent',
    },
    detail: {
      tags: ['Categories'],
      summary: 'Get metrics for a specific category',
      description:
        'Sample Request:\r\n            \r\n    GET /categories/cbb70402-1359-477f-ac92-0171cf2b5ff7/c0054336-cd89-4abf-882d-ba69b5adb25e/metrics',
      operationId: 'getCategoriesByTeamIdByCategoryIdMetrics',
    },
  })
  .get('/categories/:teamId/:categoryId/subscriptions', ({ params }) => { throw new Error('Not implemented') }, {
    params: CategoriesModel.getCategoriesByTeamIdByCategoryIdSubscriptionsParams,
    response: {
      200: CategoriesModel.getCategoriesByTeamIdByCategoryIdSubscriptionsResponse200,
      400: 'ErrorResponseContent',
      403: 'ErrorResponseContent',
      404: t.Void(),
      500: 'ErrorResponseContent',
    },
    detail: {
      tags: ['Categories'],
      summary: 'Get category subscriptions',
      description:
        'Sample Request:\r\n            \r\n    GET /categories/cbb70402-1359-477f-ac92-0171cf2b5ff7/c0054336-cd89-4abf-882d-ba69b5adb25e/subscriptions\r\n    {\r\n    }',
      operationId: 'getCategoriesByTeamIdByCategoryIdSubscriptions',
    },
  })
  .post('/categories/:teamId/:categoryId/subscriptions', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: CategoriesModel.postCategoriesByTeamIdByCategoryIdSubscriptionsParams,
    body: CategoriesModel.postCategoriesByTeamIdByCategoryIdSubscriptionsBody,
    response: {
      200: CategoriesModel.postCategoriesByTeamIdByCategoryIdSubscriptionsResponse200,
      400: 'ErrorResponseContent',
      403: 'ErrorResponseContent',
      404: t.Void(),
      500: 'ErrorResponseContent',
    },
    detail: {
      tags: ['Categories'],
      summary: 'Set category subscriptions',
      description:
        'Sample Request:\r\n            \r\n    POST /categories/cbb70402-1359-477f-ac92-0171cf2b5ff7/c0054336-cd89-4abf-882d-ba69b5adb25e/subscriptions\r\n    {\r\n    }',
      operationId: 'postCategoriesByTeamIdByCategoryIdSubscriptions',
    },
  })
