import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          ArticleId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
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
    validator('json', v.array(GymArticleDetailsDTOSchema)),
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
      v.object({
        searchText: v.optional(v.nullable(v.string())),
        gymIds: v.optional(v.nullable(v.string()), '-1'),
        type: v.optional(v.nullable(v.string()), 'all'),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        offset: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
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
      v.object({
        articleId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        gymId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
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
    validator('json', v.array(MeasureUnitDTOSchema)),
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
    validator('query', v.partial(v.object({ type: v.nullable(v.string()) }))),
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
      v.object({
        searchText: v.optional(v.nullable(v.string())),
        gymId: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '-1',
          ),
          v.metadata({ default: -1 }),
        ),
        type: v.optional(v.nullable(v.string()), 'all'),
        orderBy: v.optional(v.nullable(v.string()), '1'),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        offset: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        activeStatus: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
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
      v.partial(
        v.object({
          ArticleId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          status: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          userName: v.nullable(v.string()),
        }),
      ),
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
      v.object({
        articleID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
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
          content: { 'application/octet-stream': { schema: resolver(v.file()) } },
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
      v.object({
        gymID: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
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
          content: { 'application/json': { schema: resolver(v.array(MemberDTOSchema)) } },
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
          content: { 'application/json': { schema: resolver(v.boolean()) } },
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
      v.partial(
        v.object({
          packageId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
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
      v.partial(
        v.object({
          PackageId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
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
              schema: resolver(v.array(DefaultResponseDTOOfPackageSearchDTOSchema)),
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
      v.object({
        searchText: v.optional(v.nullable(v.string())),
        gymId: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '-1',
          ),
          v.metadata({ default: -1 }),
        ),
        type: v.optional(v.nullable(v.string()), 'all'),
        orderBy: v.optional(v.nullable(v.string()), '1'),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        offset: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        activeStatus: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        categoryId: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '-1',
          ),
          v.metadata({ default: -1 }),
        ),
        startpPrice: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        endPrice: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '9999999',
          ),
          v.metadata({ default: 9999999 }),
        ),
        requestSource: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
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
      v.object({
        packageId: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        status: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        userName: v.optional(v.nullable(v.string()), 'system'),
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
    validator('query', v.partial(v.object({ messageId: v.nullable(v.string()) }))),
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
      v.partial(
        v.object({
          UserId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          AccountNumber: v.nullable(v.string()),
          GymNumber: v.nullable(v.string()),
          ExternalEntityNumber: v.nullable(v.string()),
          Name: v.nullable(v.string()),
          Number: v.nullable(v.string()),
          IntroduceBy: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          Guardian: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          TypeId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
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
      v.partial(
        v.object({
          UserId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          AccountNumber: v.nullable(v.string()),
          GymNumber: v.nullable(v.string()),
          ExternalEntityNumber: v.nullable(v.string()),
          Name: v.nullable(v.string()),
          Number: v.nullable(v.string()),
          IntroduceBy: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          Guardian: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          TypeId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
