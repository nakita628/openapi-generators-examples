import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultResponseDTOOfStatusDTOSchema)),
            },
          },
          description: 'messageId that can use to get the status of import later on.!',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ApiExceptionSchema)) },
          },
          description: '',
        },
      },
      summary: 'update existing article\n            ',
      tags: ['Article'],
    }),
    validator('json', Schema.toStandardSchemaV1(ArticleDTOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Article',
    describeRoute({
      operationId: 'Article_Post',
      responses: {
        '202': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultResponseDTOOfStatusDTOSchema)),
            },
          },
          description: 'messageId that can use to get the status of import later on.!',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ApiResponseSchema)) },
          },
          description: '',
        },
      },
      summary: 'Add new article\n            ',
      tags: ['Article'],
    }),
    validator('json', Schema.toStandardSchemaV1(ArticleDTOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/Article',
    describeRoute({
      operationId: 'Article_Delete',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultResponseDTOOfIntegerSchema)),
            },
          },
          description: 'operation was success(true) or fail(false) ',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultResponseDTOOfIntegerSchema)),
            },
          },
          description: '',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ApiExceptionSchema)) },
          },
          description: '',
        },
      },
      summary: 'Delete article from the system\n            ',
      tags: ['Article'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ArticleId: Schema.optionalKey(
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
              .check(Schema.isInt32()),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultResponseDTOOfStatusDTOSchema)),
            },
          },
          description: 'messageId that can use to get the status of import later on.!',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ApiResponseSchema)) },
          },
          description: '',
        },
      },
      summary: 'Add article details that associate with a Gym\n            ',
      tags: ['Article'],
    }),
    validator('json', Schema.toStandardSchemaV1(Schema.Array(GymArticleDetailsDTOSchema))),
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
              schema: resolver(
                Schema.toStandardSchemaV1(DefaultResponseDTOOfListOfArticleSearchDTOSchema),
              ),
            },
          },
          description: '',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(DefaultResponseDTOOfListOfArticleSearchDTOSchema),
              ),
            },
          },
          description: '',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ApiResponseSchema)) },
          },
          description: '',
        },
      },
      tags: ['Article'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          searchText: Schema.optionalKey(Schema.NullOr(Schema.String)),
          gymIds: Schema.NullOr(Schema.String).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('-1')),
          ),
          type: Schema.NullOr(Schema.String).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('all')),
          ),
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
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Article/GymArticle/:articleId/:gymId',
    describeRoute({
      operationId: 'Article_GymArticleDetails',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GymArticleDetailsDTOSchema)),
            },
          },
          description: 'API Response with Article entity',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(DefaultResponseDTOOfListOfArticleSearchDTOSchema),
              ),
            },
          },
          description: '',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ApiResponseSchema)) },
          },
          description: '',
        },
      },
      summary: 'Get Gym specific properties for article\n            ',
      tags: ['Article'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          articleId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          gymId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultResponseDTOOfStatusDTOSchema)),
            },
          },
          description: '',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ApiResponseSchema)) },
          },
          description: '',
        },
      },
      summary: 'Add measure unit',
      tags: ['Article'],
    }),
    validator('json', Schema.toStandardSchemaV1(Schema.Array(MeasureUnitDTOSchema))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Article/MeasureUnits',
    describeRoute({
      operationId: 'Article_GetMeasureUnits',
      responses: {
        '202': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultResponseDTOOfStatusDTOSchema)),
            },
          },
          description: '',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ApiResponseSchema)) },
          },
          description: '',
        },
      },
      summary: 'Get mesure units',
      tags: ['Article'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ type: Schema.optionalKey(Schema.NullOr(Schema.String)) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Article/RevenueAccounts',
    describeRoute({
      operationId: 'Article_GetRevenueAccounts',
      responses: {
        '202': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultResponseDTOOfStatusDTOSchema)),
            },
          },
          description: '',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ApiResponseSchema)) },
          },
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
              schema: resolver(
                Schema.toStandardSchemaV1(DefaultResponseDTOOfListOfArticleSearchDTOSchema),
              ),
            },
          },
          description: 'API Response with set of a Article entities',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(DefaultResponseDTOOfListOfArticleSearchDTOSchema),
              ),
            },
          },
          description: '',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ApiResponseSchema)) },
          },
          description: '',
        },
      },
      summary: 'Search articles\nIt will only return basic information of article\n            ',
      tags: ['Article'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          searchText: Schema.optionalKey(Schema.NullOr(Schema.String)),
          gymId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(-1))),
          type: Schema.NullOr(Schema.String).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('all')),
          ),
          orderBy: Schema.NullOr(Schema.String).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('1')),
          ),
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
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          activeStatus: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/Article/UpdateStatus',
    describeRoute({
      operationId: 'Article_UpdateStatus',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultResponseDTOOfIntegerSchema)),
            },
          },
          description: '',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultResponseDTOOfIntegerSchema)),
            },
          },
          description: '',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ApiExceptionSchema)) },
          },
          description: '',
        },
      },
      summary: 'Deactivate existing article ',
      tags: ['Article'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ArticleId: Schema.optionalKey(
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
              .check(Schema.isInt32()),
          ),
          status: Schema.optionalKey(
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
              .check(Schema.isInt32()),
          ),
          userName: Schema.optionalKey(Schema.NullOr(Schema.String)),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultResponseDTOOfArticleDTOSchema)),
            },
          },
          description: 'API Response with Article entity',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ApiResponseSchema)) },
          },
          description: '',
        },
      },
      summary:
        'Get article details\nThis will return all properties related to article entity\n            ',
      tags: ['Article'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          articleID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Auth/login',
    describeRoute({
      operationId: 'Auth_Login',
      responses: {
        '200': {
          content: {
            'application/octet-stream': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.instanceOf(File))),
            },
          },
          description: 'Authorizized with a new token or unauthorized request.',
        },
      },
      summary: 'Authenticate and provide token for autherizations.\n            ',
      tags: ['Auth'],
    }),
    validator('json', Schema.toStandardSchemaV1(LoginDTOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Gym/:gymID',
    describeRoute({
      operationId: 'Gym_get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultResponseDTOOfGymDTOSchema)),
            },
          },
          description: 'API Response with Gym entity',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ApiResponseSchema)) },
          },
          description: '',
        },
      },
      summary:
        'Get gym details\nThis will return all properties related to gym entity\n            ',
      tags: ['Gym'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          gymID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Membership',
    describeRoute({
      operationId: 'Membership_Get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(MemberDTOSchema))),
            },
          },
          description: 'API Response with all Members entity as a list.',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
          },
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Boolean)) },
          },
          description: 'newly created member entity',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
          },
          description: '',
        },
      },
      summary: 'Add new Member\n            ',
      tags: ['Membership'],
    }),
    validator('json', Schema.toStandardSchemaV1(MemberDTOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Package',
    describeRoute({
      operationId: 'Package_Get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultResponseDTOOfPackageDTOSchema)),
            },
          },
          description: 'all the fields that related to the package',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultResponseDTOOfPackageDTOSchema)),
            },
          },
          description: '',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ApiExceptionSchema)) },
          },
          description: '',
        },
      },
      summary: 'Get package details by packageId\n            ',
      tags: ['Package'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          packageId: Schema.optionalKey(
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
              .check(Schema.isInt32()),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultResponseDTOOfStatusDTOSchema)),
            },
          },
          description: 'messageId that can use to get the status of import later on.!',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ApiExceptionSchema)) },
          },
          description: '',
        },
      },
      summary: 'Update existing package by its ID\n            ',
      tags: ['Package'],
    }),
    validator('json', Schema.toStandardSchemaV1(PackageDTOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Package',
    describeRoute({
      operationId: 'Package_Post',
      responses: {
        '202': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultResponseDTOOfStatusDTOSchema)),
            },
          },
          description: 'messageId that can use to get the status of import later on.!',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ApiExceptionSchema)) },
          },
          description: '',
        },
      },
      summary: 'Insert new package into the system\n            ',
      tags: ['Package'],
    }),
    validator('json', Schema.toStandardSchemaV1(PackageDTOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/Package',
    describeRoute({
      operationId: 'Package_Delete',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultResponseDTOOfBooleanSchema)),
            },
          },
          description:
            'status 1  : success, status 404 : package not found, status -2: package already in use ',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultResponseDTOOfStringSchema)),
            },
          },
          description: '',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultResponseDTOOfStringSchema)),
            },
          },
          description: '',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ApiExceptionSchema)) },
          },
          description: '',
        },
      },
      summary: 'Delete existing package\n            ',
      tags: ['Package'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          PackageId: Schema.optionalKey(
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
              .check(Schema.isInt32()),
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
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(DefaultResponseDTOOfPackageSearchDTOSchema)),
              ),
            },
          },
          description: 'basic information of package entity',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(DefaultResponseDTOOfListOfPackageSearchDTOSchema),
              ),
            },
          },
          description: '',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ApiExceptionSchema)) },
          },
          description: '',
        },
      },
      summary: 'Search packages\n            ',
      tags: ['Package'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          searchText: Schema.optionalKey(Schema.NullOr(Schema.String)),
          gymId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(-1))),
          type: Schema.NullOr(Schema.String).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('all')),
          ),
          orderBy: Schema.NullOr(Schema.String).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('1')),
          ),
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
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          activeStatus: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          categoryId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(-1))),
          startpPrice: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          endPrice: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(9999999))),
          requestSource: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/Package/UpdateStatus',
    describeRoute({
      operationId: 'Package_UpdateStatus',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultResponseDTOOfBooleanSchema)),
            },
          },
          description:
            'status 1 : success, status 404 : package not found, status -2: package already in use ',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultResponseDTOOfStringSchema)),
            },
          },
          description: '',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DefaultResponseDTOOfStringSchema)),
            },
          },
          description: '',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ApiExceptionSchema)) },
          },
          description: '',
        },
      },
      summary: 'Status update of existing package ',
      tags: ['Package'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          packageId: Schema.optionalKey(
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
              .check(Schema.isInt32()),
          ),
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
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          userName: Schema.NullOr(Schema.String).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('system')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Status',
    describeRoute({
      operationId: 'Status_Get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(MessageStatusSchema)),
            },
          },
          description: 'same response result will retrun with different status and messageText',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ProblemDetailsSchema)),
            },
          },
          description: '',
        },
      },
      summary: 'Get the current status of message',
      tags: ['Status'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ messageId: Schema.optionalKey(Schema.NullOr(Schema.String)) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Test',
    describeRoute({
      operationId: 'Test_get',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(TestDTOSchema)) },
          },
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(UserDTOSchema)) },
          },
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          UserId: Schema.optionalKey(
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
              .check(Schema.isInt32()),
          ),
          AccountNumber: Schema.optionalKey(Schema.NullOr(Schema.String)),
          GymNumber: Schema.optionalKey(Schema.NullOr(Schema.String)),
          ExternalEntityNumber: Schema.optionalKey(Schema.NullOr(Schema.String)),
          Name: Schema.optionalKey(Schema.NullOr(Schema.String)),
          Number: Schema.optionalKey(Schema.NullOr(Schema.String)),
          IntroduceBy: Schema.optionalKey(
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
              .check(Schema.isInt32()),
          ),
          Guardian: Schema.optionalKey(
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
              .check(Schema.isInt32()),
          ),
          TypeId: Schema.optionalKey(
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
              .check(Schema.isInt32()),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          UserId: Schema.optionalKey(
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
              .check(Schema.isInt32()),
          ),
          AccountNumber: Schema.optionalKey(Schema.NullOr(Schema.String)),
          GymNumber: Schema.optionalKey(Schema.NullOr(Schema.String)),
          ExternalEntityNumber: Schema.optionalKey(Schema.NullOr(Schema.String)),
          Name: Schema.optionalKey(Schema.NullOr(Schema.String)),
          Number: Schema.optionalKey(Schema.NullOr(Schema.String)),
          IntroduceBy: Schema.optionalKey(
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
              .check(Schema.isInt32()),
          ),
          Guardian: Schema.optionalKey(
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
              .check(Schema.isInt32()),
          ),
          TypeId: Schema.optionalKey(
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
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
