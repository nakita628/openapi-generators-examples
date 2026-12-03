import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ApiExceptionSchema,
  ApiResponseSchema,
  ArticleDTOSchema,
  DefaultResponseDTOOfArticleDTOSchema,
  DefaultResponseDTOOfBooleanSchema,
  DefaultResponseDTOOfGymDTOSchema,
  DefaultResponseDTOOfIntegerSchema,
  DefaultResponseDTOOfListOfArticleSearchDTOSchema,
  DefaultResponseDTOOfListOfPackageSearchDTOSchema,
  DefaultResponseDTOOfPackageDTOSchema,
  DefaultResponseDTOOfPackageSearchDTOSchema,
  DefaultResponseDTOOfStatusDTOSchema,
  DefaultResponseDTOOfStringSchema,
  GymArticleDetailsDTOSchema,
  LoginDTOSchema,
  MeasureUnitDTOSchema,
  MemberDTOSchema,
  MessageStatusSchema,
  PackageDTOSchema,
  ProblemDetailsSchema,
  TestDTOSchema,
  UserDTOSchema,
} from '../components'

export const apiHandler = new Hono()
  .put(
    '/api/Article',
    describeRoute({
      operationId: 'Article_Put',
      responses: {
        '202': {
          content: {
            'application/json': { schema: resolver(DefaultResponseDTOOfStatusDTOSchema) },
          },
          description: 'messageId that can use to get the status of import later on.!',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ApiExceptionSchema) } },
          description: '',
        },
      },
      summary: 'update existing article\n            ',
      tags: ['Article'],
    }),
    validator('json', ArticleDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Article',
    describeRoute({
      operationId: 'Article_Post',
      responses: {
        '202': {
          content: {
            'application/json': { schema: resolver(DefaultResponseDTOOfStatusDTOSchema) },
          },
          description: 'messageId that can use to get the status of import later on.!',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ApiResponseSchema) } },
          description: '',
        },
      },
      summary: 'Add new article\n            ',
      tags: ['Article'],
    }),
    validator('json', ArticleDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/Article',
    describeRoute({
      operationId: 'Article_Delete',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DefaultResponseDTOOfIntegerSchema) } },
          description: 'operation was success(true) or fail(false) ',
        },
        '404': {
          content: { 'application/json': { schema: resolver(DefaultResponseDTOOfIntegerSchema) } },
          description: '',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ApiExceptionSchema) } },
          description: '',
        },
      },
      summary: 'Delete article from the system\n            ',
      tags: ['Article'],
    }),
    validator(
      'query',
      z.object({
        ArticleId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/Article/ArticleGymDetails',
    describeRoute({
      operationId: 'Article_UpdateArticleGymDetails',
      responses: {
        '202': {
          content: {
            'application/json': { schema: resolver(DefaultResponseDTOOfStatusDTOSchema) },
          },
          description: 'messageId that can use to get the status of import later on.!',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ApiResponseSchema) } },
          description: '',
        },
      },
      summary: 'Add article details that associate with a Gym\n            ',
      tags: ['Article'],
    }),
    validator('json', z.array(GymArticleDetailsDTOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Article/GetAddons',
    describeRoute({
      operationId: 'Article_GetAddons',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(DefaultResponseDTOOfListOfArticleSearchDTOSchema),
            },
          },
          description: '',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(DefaultResponseDTOOfListOfArticleSearchDTOSchema),
            },
          },
          description: '',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ApiResponseSchema) } },
          description: '',
        },
      },
      tags: ['Article'],
    }),
    validator(
      'query',
      z.object({
        searchText: z.string().nullable().exactOptional(),
        gymIds: z.string().nullable().default('-1').exactOptional(),
        type: z.string().nullable().default('all').exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(100)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(0)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Article/GymArticle/:articleId/:gymId',
    describeRoute({
      operationId: 'Article_GymArticleDetails',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(GymArticleDetailsDTOSchema) } },
          description: 'API Response with Article entity',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(DefaultResponseDTOOfListOfArticleSearchDTOSchema),
            },
          },
          description: '',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ApiResponseSchema) } },
          description: '',
        },
      },
      summary: 'Get Gym specific properties for article\n            ',
      tags: ['Article'],
    }),
    validator(
      'param',
      z.object({
        articleId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        gymId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Article/MeasureUnit',
    describeRoute({
      operationId: 'Article_AddMeasureUnit',
      responses: {
        '202': {
          content: {
            'application/json': { schema: resolver(DefaultResponseDTOOfStatusDTOSchema) },
          },
          description: '',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ApiResponseSchema) } },
          description: '',
        },
      },
      summary: 'Add measure unit',
      tags: ['Article'],
    }),
    validator('json', z.array(MeasureUnitDTOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Article/MeasureUnits',
    describeRoute({
      operationId: 'Article_GetMeasureUnits',
      responses: {
        '202': {
          content: {
            'application/json': { schema: resolver(DefaultResponseDTOOfStatusDTOSchema) },
          },
          description: '',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ApiResponseSchema) } },
          description: '',
        },
      },
      summary: 'Get mesure units',
      tags: ['Article'],
    }),
    validator('query', z.object({ type: z.string().nullable().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Article/RevenueAccounts',
    describeRoute({
      operationId: 'Article_GetRevenueAccounts',
      responses: {
        '202': {
          content: {
            'application/json': { schema: resolver(DefaultResponseDTOOfStatusDTOSchema) },
          },
          description: '',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ApiResponseSchema) } },
          description: '',
        },
      },
      summary: 'Get Revenue Accounts ',
      tags: ['Article'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Article/Search',
    describeRoute({
      operationId: 'Article_Search',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(DefaultResponseDTOOfListOfArticleSearchDTOSchema),
            },
          },
          description: 'API Response with set of a Article entities',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(DefaultResponseDTOOfListOfArticleSearchDTOSchema),
            },
          },
          description: '',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ApiResponseSchema) } },
          description: '',
        },
      },
      summary: 'Search articles\nIt will only return basic information of article\n            ',
      tags: ['Article'],
    }),
    validator(
      'query',
      z.object({
        searchText: z.string().nullable().exactOptional(),
        gymId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(-1)
          .exactOptional(),
        type: z.string().nullable().default('all').exactOptional(),
        orderBy: z.string().nullable().default('1').exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(100)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(0)
          .exactOptional(),
        activeStatus: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/Article/UpdateStatus',
    describeRoute({
      operationId: 'Article_UpdateStatus',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DefaultResponseDTOOfIntegerSchema) } },
          description: '',
        },
        '404': {
          content: { 'application/json': { schema: resolver(DefaultResponseDTOOfIntegerSchema) } },
          description: '',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ApiExceptionSchema) } },
          description: '',
        },
      },
      summary: 'Deactivate existing article ',
      tags: ['Article'],
    }),
    validator(
      'query',
      z.object({
        ArticleId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        status: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        userName: z.string().nullable().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Article/:articleID',
    describeRoute({
      operationId: 'Article_get',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(DefaultResponseDTOOfArticleDTOSchema) },
          },
          description: 'API Response with Article entity',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ApiResponseSchema) } },
          description: '',
        },
      },
      summary:
        'Get article details\nThis will return all properties related to article entity\n            ',
      tags: ['Article'],
    }),
    validator(
      'param',
      z.object({
        articleID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Auth/login',
    describeRoute({
      operationId: 'Auth_Login',
      responses: {
        '200': {
          content: { 'application/octet-stream': { schema: resolver(z.file()) } },
          description: 'Authorizized with a new token or unauthorized request.',
        },
      },
      summary: 'Authenticate and provide token for autherizations.\n            ',
      tags: ['Auth'],
    }),
    validator('json', LoginDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Gym/:gymID',
    describeRoute({
      operationId: 'Gym_get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DefaultResponseDTOOfGymDTOSchema) } },
          description: 'API Response with Gym entity',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ApiResponseSchema) } },
          description: '',
        },
      },
      summary:
        'Get gym details\nThis will return all properties related to gym entity\n            ',
      tags: ['Gym'],
    }),
    validator(
      'param',
      z.object({
        gymID: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Membership',
    describeRoute({
      operationId: 'Membership_Get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(MemberDTOSchema)) } },
          description: 'API Response with all Members entity as a list.',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ProblemDetailsSchema) } },
          description: '',
        },
      },
      security: [{ bearer: [] }],
      summary:
        'Get all of the members details\nThis will return all properties related to member entity\n            ',
      tags: ['Membership'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Membership',
    describeRoute({
      operationId: 'Membership_Post',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.boolean()) } },
          description: 'newly created member entity',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ProblemDetailsSchema) } },
          description: '',
        },
      },
      summary: 'Add new Member\n            ',
      tags: ['Membership'],
    }),
    validator('json', MemberDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Package',
    describeRoute({
      operationId: 'Package_Get',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(DefaultResponseDTOOfPackageDTOSchema) },
          },
          description: 'all the fields that related to the package',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(DefaultResponseDTOOfPackageDTOSchema) },
          },
          description: '',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ApiExceptionSchema) } },
          description: '',
        },
      },
      summary: 'Get package details by packageId\n            ',
      tags: ['Package'],
    }),
    validator(
      'query',
      z.object({
        packageId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/Package',
    describeRoute({
      operationId: 'Package_Put',
      responses: {
        '202': {
          content: {
            'application/json': { schema: resolver(DefaultResponseDTOOfStatusDTOSchema) },
          },
          description: 'messageId that can use to get the status of import later on.!',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ApiExceptionSchema) } },
          description: '',
        },
      },
      summary: 'Update existing package by its ID\n            ',
      tags: ['Package'],
    }),
    validator('json', PackageDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Package',
    describeRoute({
      operationId: 'Package_Post',
      responses: {
        '202': {
          content: {
            'application/json': { schema: resolver(DefaultResponseDTOOfStatusDTOSchema) },
          },
          description: 'messageId that can use to get the status of import later on.!',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ApiExceptionSchema) } },
          description: '',
        },
      },
      summary: 'Insert new package into the system\n            ',
      tags: ['Package'],
    }),
    validator('json', PackageDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/Package',
    describeRoute({
      operationId: 'Package_Delete',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DefaultResponseDTOOfBooleanSchema) } },
          description:
            'status 1  : success, status 404 : package not found, status -2: package already in use ',
        },
        '400': {
          content: { 'application/json': { schema: resolver(DefaultResponseDTOOfStringSchema) } },
          description: '',
        },
        '404': {
          content: { 'application/json': { schema: resolver(DefaultResponseDTOOfStringSchema) } },
          description: '',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ApiExceptionSchema) } },
          description: '',
        },
      },
      summary: 'Delete existing package\n            ',
      tags: ['Package'],
    }),
    validator(
      'query',
      z.object({
        PackageId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Package/Search',
    describeRoute({
      operationId: 'Package_Search',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(z.array(DefaultResponseDTOOfPackageSearchDTOSchema)),
            },
          },
          description: 'basic information of package entity',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(DefaultResponseDTOOfListOfPackageSearchDTOSchema),
            },
          },
          description: '',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ApiExceptionSchema) } },
          description: '',
        },
      },
      summary: 'Search packages\n            ',
      tags: ['Package'],
    }),
    validator(
      'query',
      z.object({
        searchText: z.string().nullable().exactOptional(),
        gymId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(-1)
          .exactOptional(),
        type: z.string().nullable().default('all').exactOptional(),
        orderBy: z.string().nullable().default('1').exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(100)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(0)
          .exactOptional(),
        activeStatus: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .exactOptional(),
        categoryId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(-1)
          .exactOptional(),
        startpPrice: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(0)
          .exactOptional(),
        endPrice: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(9999999)
          .exactOptional(),
        requestSource: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/Package/UpdateStatus',
    describeRoute({
      operationId: 'Package_UpdateStatus',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DefaultResponseDTOOfBooleanSchema) } },
          description:
            'status 1 : success, status 404 : package not found, status -2: package already in use ',
        },
        '400': {
          content: { 'application/json': { schema: resolver(DefaultResponseDTOOfStringSchema) } },
          description: '',
        },
        '404': {
          content: { 'application/json': { schema: resolver(DefaultResponseDTOOfStringSchema) } },
          description: '',
        },
        '500': {
          content: { 'application/json': { schema: resolver(ApiExceptionSchema) } },
          description: '',
        },
      },
      summary: 'Status update of existing package ',
      tags: ['Package'],
    }),
    validator(
      'query',
      z.object({
        packageId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        status: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .exactOptional(),
        userName: z.string().nullable().default('system').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Status',
    describeRoute({
      operationId: 'Status_Get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(MessageStatusSchema) } },
          description: 'same response result will retrun with different status and messageText',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ProblemDetailsSchema) } },
          description: '',
        },
      },
      summary: 'Get the current status of message',
      tags: ['Status'],
    }),
    validator('query', z.object({ messageId: z.string().nullable().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Test',
    describeRoute({
      operationId: 'Test_get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TestDTOSchema) } },
          description: 'API Response with test objects as a list.',
        },
      },
      summary: 'Get the all Test objects.\n            ',
      tags: ['Test'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/User',
    describeRoute({
      operationId: 'User_Get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(UserDTOSchema) } },
          description: 'API Response with User entity',
        },
      },
      summary:
        'Get all Users detail\nThis will return all properties related to User entity\n            ',
      tags: ['User'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/User/registerUser',
    describeRoute({
      operationId: 'User_registerUser',
      responses: { '200': { description: 'API Response' }, '404': { description: '' } },
      summary: 'Register a new User\n            ',
      tags: ['User'],
    }),
    validator(
      'query',
      z.object({
        UserId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        AccountNumber: z.string().nullable().exactOptional(),
        GymNumber: z.string().nullable().exactOptional(),
        ExternalEntityNumber: z.string().nullable().exactOptional(),
        Name: z.string().nullable().exactOptional(),
        Number: z.string().nullable().exactOptional(),
        IntroduceBy: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        Guardian: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        TypeId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/User/updateuser',
    describeRoute({
      operationId: 'User_updateUser',
      responses: {
        '200': { description: 'API Response true or false' },
        '404': { description: '' },
      },
      summary: 'Update an exsisting User\n            ',
      tags: ['User'],
    }),
    validator(
      'query',
      z.object({
        UserId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        AccountNumber: z.string().nullable().exactOptional(),
        GymNumber: z.string().nullable().exactOptional(),
        ExternalEntityNumber: z.string().nullable().exactOptional(),
        Name: z.string().nullable().exactOptional(),
        Number: z.string().nullable().exactOptional(),
        IntroduceBy: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        Guardian: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        TypeId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
