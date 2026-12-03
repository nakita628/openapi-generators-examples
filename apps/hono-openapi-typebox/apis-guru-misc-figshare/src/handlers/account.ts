import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  AccountSchema,
  AccountCreateSchema,
  AccountGroupRolesSchema,
  AccountGroupRolesCreateSchema,
  AccountReportSchema,
  AccountUpdateSchema,
  ArticleSchema,
  ArticleCompletePrivateSchema,
  ArticleConfidentialitySchema,
  ArticleCreateSchema,
  ArticleDOISchema,
  ArticleEmbargoSchema,
  ArticleEmbargoUpdaterSchema,
  ArticleHandleSchema,
  ArticleProjectCreateSchema,
  ArticleUpdateSchema,
  ArticleWithProjectSchema,
  ArticlesCreatorSchema,
  AuthorSchema,
  AuthorCompleteSchema,
  AuthorsCreatorSchema,
  CategoriesCreatorSchema,
  CategorySchema,
  CollectionSchema,
  CollectionCompletePrivateSchema,
  CollectionCreateSchema,
  CollectionDOISchema,
  CollectionHandleSchema,
  CollectionPrivateLinkCreatorSchema,
  CollectionUpdateSchema,
  ConfidentialityCreatorSchema,
  CreateProjectResponseSchema,
  CurationSchema,
  CurationCommentSchema,
  CurationCommentCreateSchema,
  CurationDetailSchema,
  ErrorMessageSchema,
  FileCreatorSchema,
  FileIdSchema,
  FundingInformationSchema,
  FundingSearchSchema,
  GroupSchema,
  GroupEmbargoOptionsSchema,
  InstitutionSchema,
  InstitutionAccountsSearchSchema,
  LicenseSchema,
  LocationSchema,
  LocationWarningsSchema,
  LocationWarningsUpdateSchema,
  PrivateArticleSearchSchema,
  PrivateAuthorsSearchSchema,
  PrivateCollectionSearchSchema,
  PrivateFileSchema,
  PrivateLinkSchema,
  PrivateLinkCreatorSchema,
  PrivateLinkResponseSchema,
  ProjectArticleSchema,
  ProjectCollaboratorSchema,
  ProjectCollaboratorInviteSchema,
  ProjectCompletePrivateSchema,
  ProjectCreateSchema,
  ProjectNoteSchema,
  ProjectNoteCreateSchema,
  ProjectNotePrivateSchema,
  ProjectPrivateSchema,
  ProjectUpdateSchema,
  ProjectsSearchSchema,
  ResourceSchema,
  ResponseMessageSchema,
  RoleSchema,
  ShortAccountSchema,
  ShortCustomFieldSchema,
  UserSchema,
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

export const accountHandler = new Hono()
  .get(
    '/account',
    describeRoute({
      description: 'Account information for token/personal token',
      operationId: 'private_account',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(AccountSchema)) } },
          description: 'OK. Account representation',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
          description: 'Forbidden',
        },
        '500': { description: 'Internal Server Error' },
      },
      security: [{ OAuth2: ['all'] }],
      summary: 'Private Account information',
      tags: ['other'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account/articles',
    describeRoute({
      description: 'Get Own Articles',
      operationId: 'private_articles_list',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(ArticleSchema))) },
          },
          description: 'OK. An array of articles belonging to the account',
        },
        '400': { description: 'Bad Request' },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
          description: 'Forbidden',
        },
        '500': { description: 'Internal Server Error' },
      },
      security: [{ OAuth2: ['all'] }],
      summary: 'Private Articles',
      tags: ['articles'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 5000,
                () => 'must be <= 5000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          page_size: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
                (value) => Number(value) <= 5000,
                () => 'must be <= 5000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/account/articles',
    describeRoute({
      description: 'Create a new Article by sending article information',
      operationId: 'private_article_create',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(LocationWarningsSchema)) },
          },
          description: 'Created',
        },
        '400': { description: 'Bad Request' },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
          description: 'Forbidden',
        },
        '500': { description: 'Internal Server Error' },
      },
      security: [{ OAuth2: ['all'] }],
      summary: 'Create new Article',
      tags: ['articles'],
    }),
    validator('json', toStandardSchemaV1(ArticleCreateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account/articles/export',
    describeRoute({
      description:
        'Return status on all reports generated for the account from the oauth credentials',
      operationId: 'account_article_report',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(AccountReportSchema))),
            },
          },
          description: 'OK. An array of account report entries',
        },
        '400': { description: 'Bad Request' },
        '500': { description: 'Internal Server Error' },
      },
      security: [{ OAuth2: ['all'] }],
      summary: 'Account Article Report',
      tags: ['articles'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          group_id: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/account/articles/export',
    describeRoute({
      description:
        'Initiate a new Article Report for this Account. There is a limit of 1 report per day.',
      operationId: 'account_article_report_generate',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AccountReportSchema)) },
          },
          description: 'OK. AccountReport created.',
        },
        '429': { description: 'Too Many Requests' },
        '500': { description: 'Internal Server Error' },
      },
      security: [{ OAuth2: ['all'] }],
      summary: 'Initiate a new Report',
      tags: ['articles'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/account/articles/search',
    describeRoute({
      description: 'Returns a list of private articles filtered by the search parameters',
      operationId: 'private_articles_search',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(ArticleWithProjectSchema))),
            },
          },
          description: 'OK. An array of articles',
        },
        '400': { description: 'Bad Request' },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
          description: 'Forbidden',
        },
        '500': { description: 'Internal Server Error' },
      },
      security: [{ OAuth2: ['all'] }],
      summary: 'Private Articles search',
      tags: ['articles'],
    }),
    validator('json', toStandardSchemaV1(PrivateArticleSearchSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account/articles/:article_id',
    describeRoute({
      description: 'View a private article',
      operationId: 'private_article_details',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ArticleCompletePrivateSchema)),
            },
          },
          description: 'OK. Article representation',
        },
        '400': { description: 'Bad Request' },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
          description: 'Forbidden',
        },
        '404': { description: 'Not Found' },
        '500': { description: 'Internal Server Error' },
      },
      security: [{ OAuth2: ['all'] }],
      summary: 'Article details',
      tags: ['articles'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          article_id: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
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
    '/account/articles/:article_id',
    describeRoute({
      description:
        'Updating an article by passing body parameters; request can also be made with the PATCH method.',
      operationId: 'private_article_update',
      responses: {
        '205': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(LocationWarningsUpdateSchema)),
            },
          },
          description: 'Reset Content',
          headers: {
            Location: {
              description: 'Location of newly created article',
              schema: { format: 'link', type: 'string' },
            },
          },
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
          description: 'Forbidden',
        },
        '404': { description: 'Not Found' },
        '500': { description: 'Internal Server Error' },
      },
      security: [{ OAuth2: ['all'] }],
      summary: 'Update article',
      tags: ['articles'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          article_id: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(ArticleUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/account/articles/:article_id',
    describeRoute({
      description: 'Delete an article',
      operationId: 'private_article_delete',
      responses: {
        '204': { description: 'No Content' },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
          description: 'Forbidden',
        },
        '404': { description: 'Not Found' },
        '500': { description: 'Internal Server Error' },
      },
      security: [{ OAuth2: ['all'] }],
      summary: 'Delete article',
      tags: ['articles'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          article_id: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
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
    '/account/articles/:article_id/authors',
    describeRoute({
      description: 'List article authors',
      operationId: 'private_article_authors_list',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(AuthorSchema))) },
          },
          description: 'OK. Authors list for article',
        },
        '400': { description: 'Bad Request' },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
          description: 'Forbidden',
        },
        '404': { description: 'Not Found' },
        '500': { description: 'Internal Server Error' },
      },
      security: [{ OAuth2: ['all'] }],
      summary: 'List article authors',
      tags: ['articles'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          article_id: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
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
    '/account/articles/:article_id/authors',
    describeRoute({
      description:
        'Associate new authors with the article. This will remove all already associated authors and add these new ones',
      operationId: 'private_article_authors_replace',
      responses: {
        '205': {
          description: 'Reset Content',
          headers: {
            Location: {
              description: 'Location of list of authors',
              schema: { format: 'url', type: 'string' },
            },
          },
        },
        '400': {
          description:
            'Bad Request. Article ID must be an integer and bigger than 0. Author with ID Not Found.',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
          description: 'Forbidden',
        },
        '404': { description: 'Not Found' },
        '500': { description: 'Internal Server Error' },
      },
      security: [{ OAuth2: ['all'] }],
      summary: 'Replace article authors',
      tags: ['articles'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          article_id: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(AuthorsCreatorSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/account/articles/:article_id/authors',
    describeRoute({
      description:
        'Associate new authors with the article. This will add new authors to the list of already associated authors',
      operationId: 'private_article_authors_add',
      responses: {
        '205': {
          description: 'Reset Content',
          headers: {
            Location: {
              description: 'Location of list of authors',
              schema: { format: 'url', type: 'string' },
            },
          },
        },
        '400': { description: 'Bad Request' },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
          description: 'Forbidden',
        },
        '404': { description: 'Not Found' },
        '500': { description: 'Internal Server Error' },
      },
      security: [{ OAuth2: ['all'] }],
      summary: 'Add article authors',
      tags: ['articles'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          article_id: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(AuthorsCreatorSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/account/articles/:article_id/authors/:author_id',
    describeRoute({
      description: 'De-associate author from article',
      operationId: 'private_article_author_delete',
      responses: {
        '204': { description: 'No Content' },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
          description: 'Forbidden',
        },
        '404': { description: 'Not Found' },
        '500': { description: 'Internal Server Error' },
      },
      security: [{ OAuth2: ['all'] }],
      summary: 'Delete article author',
      tags: ['articles'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          article_id: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          author_id: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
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
    '/account/articles/:article_id/categories',
    describeRoute({
      description: 'List article categories',
      operationId: 'private_article_categories_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(CategorySchema))),
            },
          },
          description: 'OK. Article categories',
        },
        '400': { description: 'Bad Request' },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
          description: 'Forbidden',
        },
        '404': { description: 'Not Found' },
        '500': { description: 'Internal Server Error' },
      },
      security: [{ OAuth2: ['all'] }],
      summary: 'List article categories',
      tags: ['articles'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          article_id: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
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
    '/account/articles/:article_id/categories',
    describeRoute({
      description:
        'Associate new categories with the article. This will remove all already associated categories and add these new ones',
      operationId: 'private_article_categories_replace',
      responses: {
        '205': { description: 'Reset Content' },
        '400': { description: 'Bad Request' },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
          description: 'Forbidden',
        },
        '404': { description: 'Not Found' },
        '500': { description: 'Internal Server Error' },
      },
      security: [{ OAuth2: ['all'] }],
      summary: 'Replace article categories',
      tags: ['articles'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          article_id: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(CategoriesCreatorSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/account/articles/:article_id/categories',
    describeRoute({
      description:
        'Associate new categories with the article. This will add new categories to the list of already associated categories',
      operationId: 'private_article_categories_add',
      responses: {
        '205': { description: 'Reset Content' },
        '400': { description: 'Bad Request' },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
          description: 'Forbidden',
        },
        '404': { description: 'Not Found' },
        '500': { description: 'Internal Server Error' },
      },
      security: [{ OAuth2: ['all'] }],
      summary: 'Add article categories',
      tags: ['articles'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          article_id: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(CategoriesCreatorSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/account/articles/:article_id/categories/:category_id',
    describeRoute({
      description: 'De-associate category from article',
      operationId: 'private_article_category_delete',
      responses: {
        '204': { description: 'No Content' },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
          description: 'Forbidden',
        },
        '404': { description: 'Not Found' },
        '500': { description: 'Internal Server Error' },
      },
      security: [{ OAuth2: ['all'] }],
      summary: 'Delete article category',
      tags: ['articles'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          article_id: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          category_id: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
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
    '/account/articles/:article_id/confidentiality',
    describeRoute({
      description:
        'View confidentiality settings. The confidentiality feature is now deprecated. This has been replaced by the new extended embargo functionality and all items that used to be confidential have now been migrated to items with a permanent embargo on files. All API endpoints related to this functionality will remain for backwards compatibility, but will now be attached to the new extended embargo workflows.',
      operationId: 'private_article_confidentiality_details',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ArticleConfidentialitySchema)),
            },
          },
          description: 'OK. Article categories',
        },
        '400': { description: 'Bad Request' },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
          description: 'Forbidden',
        },
        '404': { description: 'Not Found' },
        '500': { description: 'Internal Server Error' },
      },
      security: [{ OAuth2: ['all'] }],
      summary: 'Article confidentiality details',
      tags: ['articles'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          article_id: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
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
    '/account/articles/:article_id/confidentiality',
    describeRoute({
      description:
        'Update confidentiality settings. The confidentiality feature is now deprecated. This has been replaced by the new extended embargo functionality and all items that used to be confidential have now been migrated to items with a permanent embargo on files. All API endpoints related to this functionality will remain for backwards compatibility, but will now be attached to the new extended embargo workflows.',
      operationId: 'private_article_confidentiality_update',
      responses: {
        '205': { description: 'Reset Content' },
        '400': { description: 'Bad Request' },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
          description: 'Forbidden',
        },
        '404': { description: 'Not Found' },
        '500': { description: 'Internal Server Error' },
      },
      security: [{ OAuth2: ['all'] }],
      summary: 'Update article confidentiality',
      tags: ['articles'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          article_id: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(ConfidentialityCreatorSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/account/articles/:article_id/confidentiality',
    describeRoute({
      description:
        'Delete confidentiality settings. The confidentiality feature is now deprecated. This has been replaced by the new extended embargo functionality and all items that used to be confidential have now been migrated to items with a permanent embargo on files. All API endpoints related to this functionality will remain for backwards compatibility, but will now be attached to the new extended embargo workflows.',
      operationId: 'private_article_confidentiality_delete',
      responses: {
        '204': { description: 'No Content' },
        '400': { description: 'Bad Request' },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
          description: 'Forbidden',
        },
        '404': { description: 'Not Found' },
        '500': { description: 'Internal Server Error' },
      },
      security: [{ OAuth2: ['all'] }],
      summary: 'Delete article confidentiality',
      tags: ['articles'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          article_id: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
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
    '/account/articles/:article_id/embargo',
    describeRoute({
      description: 'View a private article embargo details',
      operationId: 'private_article_embargo_details',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ArticleEmbargoSchema)) },
          },
          description: 'OK. Embargo for article',
        },
        '400': { description: 'Bad Request' },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
          description: 'Forbidden',
        },
        '404': { description: 'Not Found' },
        '500': { description: 'Internal Server Error' },
      },
      security: [{ OAuth2: ['all'] }],
      summary: 'Article Embargo Details',
      tags: ['articles'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          article_id: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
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
    '/account/articles/:article_id/embargo',
    describeRoute({
      description:
        'Note: setting an article under whole embargo does not imply that the article will be published when the embargo will expire. You must explicitly call the publish endpoint to enable this functionality.',
      operationId: 'private_article_embargo_update',
      responses: {
        '205': {
          description: 'Reset Content',
          headers: {
            Location: {
              description: 'Location of embargo',
              schema: { format: 'link', type: 'string' },
            },
          },
        },
        '400': { description: 'Bad Request' },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
          description: 'Forbidden',
        },
        '404': { description: 'Not Found' },
        '500': { description: 'Internal Server Error' },
      },
      security: [{ OAuth2: ['all'] }],
      summary: 'Update Article Embargo',
      tags: ['articles'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          article_id: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(ArticleEmbargoUpdaterSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/account/articles/:article_id/embargo',
    describeRoute({
      description: 'Will lift the embargo for the specified article',
      operationId: 'private_article_embargo_delete',
      responses: {
        '204': { description: 'No Content' },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
          description: 'Forbidden',
        },
        '404': { description: 'Not Found' },
        '500': { description: 'Internal Server Error' },
      },
      security: [{ OAuth2: ['all'] }],
      summary: 'Delete Article Embargo',
      tags: ['articles'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          article_id: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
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
    '/account/articles/:article_id/files',
    describeRoute({
      description: 'List private files',
      operationId: 'private_article_files_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(PrivateFileSchema))),
            },
          },
          description: 'OK. Article files list',
        },
        '400': { description: 'Bad Request' },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
          description: 'Forbidden',
        },
        '404': { description: 'Not Found' },
        '500': { description: 'Internal Server Error' },
      },
      security: [{ OAuth2: ['all'] }],
      summary: 'List article files',
      tags: ['articles'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          article_id: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/account/articles/:article_id/files',
    describeRoute({
      description:
        'Initiate a new file upload within the article. Either use the link property to point to an existing file that resides elsewhere and will not be uploaded to Figshare or use the other 3 parameters (md5, name, size).',
      operationId: 'private_article_upload_initiate',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(LocationSchema)) } },
          description: 'Created',
          headers: {
            Location: {
              description: 'Location of new file',
              schema: { format: 'url', type: 'string' },
            },
          },
        },
        '400': { description: 'Bad Request' },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
          description: 'Forbidden',
        },
        '404': { description: 'Not Found' },
        '422': { description: 'Unprocessable Entity. Parameters missing or incorrect' },
        '500': { description: 'Internal Server Error' },
      },
      security: [{ OAuth2: ['all'] }],
      summary: 'Initiate Upload',
      tags: ['articles'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          article_id: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(FileCreatorSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account/articles/:article_id/files/:file_id',
    describeRoute({
      description: 'View details of file for specified article',
      operationId: 'private_article_file',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PrivateFileSchema)) },
          },
          description: 'OK. Article private file',
        },
        '400': { description: 'Bad Request' },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
          description: 'Forbidden',
        },
        '404': { description: 'Not Found' },
        '500': { description: 'Internal Server Error' },
      },
      security: [{ OAuth2: ['all'] }],
      summary: 'Single File',
      tags: ['articles'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          article_id: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          file_id: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/account/articles/:article_id/files/:file_id',
    describeRoute({
      description: 'Complete file upload',
      operationId: 'private_article_upload_complete',
      responses: {
        '202': { description: 'Accepted' },
        '400': { description: 'Bad Request' },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
          description: 'Forbidden',
        },
        '404': { description: 'Not Found' },
        '500': { description: 'Internal Server Error' },
      },
      security: [{ OAuth2: ['all'] }],
      summary: 'Complete Upload',
      tags: ['articles'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          article_id: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          file_id: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/account/articles/:article_id/files/:file_id',
    describeRoute({
      description: 'Complete file upload',
      operationId: 'private_article_file_delete',
      responses: {
        '204': { description: 'No Content' },
        '400': { description: 'Bad Request' },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
          description: 'Forbidden',
        },
        '404': { description: 'Not Found' },
        '500': { description: 'Internal Server Error' },
      },
      security: [{ OAuth2: ['all'] }],
      summary: 'File Delete',
      tags: ['articles'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          article_id: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          file_id: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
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
    '/account/articles/:article_id/private_links',
    describeRoute({
      description: 'List private links',
      operationId: 'private_article_private_link',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(PrivateLinkSchema))),
            },
          },
          description: 'OK. Article private links',
        },
        '400': { description: 'Bad Request' },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
          description: 'Forbidden',
        },
        '404': { description: 'Not Found' },
        '500': { description: 'Internal Server Error' },
      },
      security: [{ OAuth2: ['all'] }],
      summary: 'List private links',
      tags: ['articles'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          article_id: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/account/articles/:article_id/private_links',
    describeRoute({
      description: 'Create new private link for this article',
      operationId: 'private_article_private_link_create',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PrivateLinkResponseSchema)) },
          },
          description: 'Created',
          headers: {
            Location: {
              description: 'Location of private link',
              schema: { format: 'url', type: 'string' },
            },
          },
        },
        '400': { description: 'Bad Request' },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
          description: 'Forbidden',
        },
        '404': { description: 'Not Found' },
        '422': { description: 'Unprocessable Entity' },
        '500': { description: 'Internal Server Error' },
      },
      security: [{ OAuth2: ['all'] }],
      summary: 'Create private link',
      tags: ['articles'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          article_id: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(PrivateLinkCreatorSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/account/articles/:article_id/private_links/:link_id',
    describeRoute({
      description: 'Update existing private link for this article',
      operationId: 'private_article_private_link_update',
      responses: {
        '205': {
          description: 'Reset Content',
          headers: {
            Location: {
              description: 'Location of private link',
              schema: { format: 'url', type: 'string' },
            },
          },
        },
        '400': { description: 'Bad Request' },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
          description: 'Forbidden',
        },
        '404': { description: 'Not Found' },
        '422': { description: 'Unprocessable Entity' },
        '500': { description: 'Internal Server Error' },
      },
      security: [{ OAuth2: ['all'] }],
      summary: 'Update private link',
      tags: ['articles'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          article_id: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          link_id: Type.String(),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(PrivateLinkCreatorSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/account/articles/:article_id/private_links/:link_id',
    describeRoute({
      description: 'Disable/delete private link for this article',
      operationId: 'private_article_private_link_delete',
      responses: {
        '204': { description: 'No Content' },
        '400': { description: 'Bad Request' },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
          description: 'Forbidden',
        },
        '404': { description: 'Not Found' },
        '500': { description: 'Internal Server Error' },
      },
      security: [{ OAuth2: ['all'] }],
      summary: 'Disable private link',
      tags: ['articles'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          article_id: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          link_id: Type.String(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/account/articles/:article_id/publish',
    describeRoute({
      description:
        '- If the whole article is under embargo, it will not be published immediately, but when the embargo expires or is lifted.\n- When an article is published, a new public version will be generated. Any further updates to the article will affect the private article data. In order to make these changes publicly visible, an explicit publish operation is needed.',
      operationId: 'private_article_publish',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(LocationSchema)) } },
          description: 'Created',
          headers: {
            Location: {
              description: 'Location of newly published article',
              schema: { format: 'link', type: 'string' },
            },
          },
        },
        '400': { description: 'Bad Request' },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
          description: 'Forbidden',
        },
        '404': { description: 'Not Found' },
        '500': { description: 'Internal Server Error' },
      },
      security: [{ OAuth2: ['all'] }],
      summary: 'Private Article Publish',
      tags: ['articles'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          article_id: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/account/articles/:article_id/reserve_doi',
    describeRoute({
      description: 'Reserve DOI for article',
      operationId: 'private_article_reserve_doi',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ArticleDOISchema)) },
          },
          description: 'OK',
        },
        '400': { description: 'Bad Request' },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
          description: 'Forbidden',
        },
        '404': { description: 'Not Found' },
        '500': { description: 'Internal Server Error' },
      },
      security: [{ OAuth2: ['all'] }],
      summary: 'Private Article Reserve DOI',
      tags: ['articles'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          article_id: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/account/articles/:article_id/reserve_handle',
    describeRoute({
      description: 'Reserve Handle for article',
      operationId: 'private_article_reserve_handle',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ArticleHandleSchema)) },
          },
          description: 'OK',
        },
        '400': { description: 'Bad Request' },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
          description: 'Forbidden',
        },
        '404': { description: 'Not Found' },
        '500': { description: 'Internal Server Error' },
      },
      security: [{ OAuth2: ['all'] }],
      summary: 'Private Article Reserve Handle',
      tags: ['articles'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          article_id: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/account/articles/:article_id/resource',
    describeRoute({
      description: 'Edit article resource data.',
      operationId: 'private_article_resource',
      responses: {
        '205': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(LocationSchema)) } },
          description: 'Reset Content',
          headers: {
            Location: {
              description: 'Location for account article details',
              schema: { format: 'link', type: 'string' },
            },
          },
        },
        '400': { description: 'Bad Request' },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
          description: 'Forbidden',
        },
        '404': { description: 'Not Found' },
        '422': { description: 'Unprocessable Entity' },
      },
      security: [{ OAuth2: ['all'] }],
      summary: 'Private Article Resource',
      tags: ['articles'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          article_id: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(ResourceSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/account/articles/:article_id/versions/:version_id/',
    describeRoute({
      description:
        'Updating an article version by passing body parameters; request can also be made with the PATCH method.',
      operationId: 'article_version_update',
      responses: {
        '205': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(LocationWarningsUpdateSchema)),
            },
          },
          description: 'Reset Content',
          headers: {
            Location: {
              description: 'Location of newly created article',
              schema: { format: 'link', type: 'string' },
            },
          },
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
          description: 'Forbidden',
        },
        '404': { description: 'Not Found' },
        '500': { description: 'Internal Server Error' },
      },
      security: [{ OAuth2: ['all'] }],
      summary: 'Update article version',
      tags: ['articles'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          article_id: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          version_id: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(ArticleUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/account/articles/:article_id/versions/:version_id/update_thumb',
    describeRoute({
      description:
        'For a given public article version update the article thumbnail by choosing one of the associated files',
      operationId: 'article_version_update_thumb',
      responses: {
        '205': {
          description: 'Reset Content',
          headers: {
            Location: {
              description: 'Location for article version details',
              schema: { format: 'link', type: 'string' },
            },
          },
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
          description: 'Forbidden',
        },
        '404': { description: 'Not Found' },
        '422': { description: 'Unprocessable Entity' },
      },
      security: [{ OAuth2: ['all'] }],
      summary: 'Update article version thumbnail',
      tags: ['articles'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          article_id: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          version_id: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(FileIdSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/account/authors/search',
    describeRoute({
      description: 'Search for authors',
      operationId: 'private_authors_search',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(AuthorSchema))) },
          },
          description: 'OK. An array of authors',
        },
        '400': { description: 'Bad Request' },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
          description: 'Forbidden',
        },
        '500': { description: 'Internal Server Error' },
      },
      security: [{ OAuth2: ['all'] }],
      summary: 'Search Authors',
      tags: ['authors'],
    }),
    validator('json', toStandardSchemaV1(PrivateAuthorsSearchSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account/authors/:author_id',
    describeRoute({
      description: 'View author details',
      operationId: 'private_author_details',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AuthorCompleteSchema)) },
          },
          description: 'OK. Article representation',
        },
        '400': { description: 'Bad Request' },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
          description: 'Forbidden',
        },
        '404': { description: 'Not Found' },
        '500': { description: 'Internal Server Error' },
      },
      security: [{ OAuth2: ['all'] }],
      summary: 'Author details',
      tags: ['authors'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          author_id: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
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
    '/account/categories',
    describeRoute({
      description: 'List institution categories (including parent Categories)',
      operationId: 'private_categories_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(CategorySchema))),
            },
          },
          description: 'OK. An array of categories',
        },
        '400': { description: 'Bad Request' },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
          description: 'Forbidden',
        },
        '500': { description: 'Internal Server Error' },
      },
      security: [{ OAuth2: ['all'] }],
      summary: 'Private Account Categories',
      tags: ['institutions'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account/collections',
    describeRoute({
      description: 'List private collections',
      operationId: 'private_collections_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(CollectionSchema))),
            },
          },
          description: 'OK. An array of collections',
        },
        '400': { description: 'Bad Request' },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
          description: 'Forbidden',
        },
        '500': { description: 'Internal Server Error' },
      },
      security: [{ OAuth2: ['all'] }],
      summary: 'Private Collections List',
      tags: ['collections'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 5000,
                () => 'must be <= 5000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          page_size: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
                (value) => Number(value) <= 5000,
                () => 'must be <= 5000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          order: Type.Optional(
            Type.Union(
              [
                Type.Literal('published_date'),
                Type.Literal('modified_date'),
                Type.Literal('views'),
                Type.Literal('shares'),
                Type.Literal('cites'),
              ],
              { default: 'published_date' },
            ),
          ),
          order_direction: Type.Optional(
            Type.Union([Type.Literal('asc'), Type.Literal('desc')], { default: 'desc' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/account/collections',
    describeRoute({
      description: 'Create a new Collection by sending collection information',
      operationId: 'private_collection_create',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(LocationWarningsSchema)) },
          },
          description: 'Created',
        },
        '400': { description: 'Bad Request' },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
          description: 'Forbidden',
        },
        '500': { description: 'Internal Server Error' },
      },
      security: [{ OAuth2: ['all'] }],
      summary: 'Create collection',
      tags: ['collections'],
    }),
    validator('json', toStandardSchemaV1(CollectionCreateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/account/collections/search',
    describeRoute({
      description: 'Returns a list of private Collections',
      operationId: 'private_collections_search',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(CollectionSchema))),
            },
          },
          description: 'OK. An array of collections',
        },
        '400': { description: 'Bad Request' },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
          description: 'Forbidden',
        },
        '500': { description: 'Internal Server Error' },
      },
      security: [{ OAuth2: ['all'] }],
      summary: 'Private Collections Search',
      tags: ['collections'],
    }),
    validator('json', toStandardSchemaV1(PrivateCollectionSearchSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account/collections/:collection_id',
    describeRoute({
      description: 'View a collection',
      operationId: 'private_collection_details',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CollectionCompletePrivateSchema)),
            },
          },
          description: 'OK. Collection representation',
        },
        '400': { description: 'Bad Request' },
        '404': { description: 'Not Found' },
        '500': { description: 'Internal Server Error' },
      },
      security: [{ OAuth2: ['all'] }],
      summary: 'Collection details',
      tags: ['collections'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          collection_id: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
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
    '/account/collections/:collection_id',
    describeRoute({
      description: 'Update collection details; request can also be made with the PATCH method.',
      operationId: 'private_collection_update',
      responses: {
        '205': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(LocationWarningsUpdateSchema)),
            },
          },
          description: 'Reset Content',
          headers: {
            Location: {
              description: 'Location of collection',
              schema: { format: 'link', type: 'string' },
            },
          },
        },
        '400': { description: 'Bad Request' },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
          description: 'Forbidden',
        },
        '404': { description: 'Not Found' },
        '500': { description: 'Internal Server Error' },
      },
      security: [{ OAuth2: ['all'] }],
      summary: 'Update collection',
      tags: ['collections'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          collection_id: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(CollectionUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/account/collections/:collection_id',
    describeRoute({
      description: 'Delete n collection',
      operationId: 'private_collection_delete',
      responses: {
        '204': { description: 'No Content' },
        '400': { description: 'Bad Request' },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
          description: 'Forbidden',
        },
        '404': { description: 'Not Found' },
        '500': { description: 'Internal Server Error' },
      },
      security: [{ OAuth2: ['all'] }],
      summary: 'Delete collection',
      tags: ['collections'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          collection_id: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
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
    '/account/collections/:collection_id/articles',
    describeRoute({
      description: 'List collection articles',
      operationId: 'private_collection_articles_list',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(ArticleSchema))) },
          },
          description: 'OK. Articles List',
        },
        '400': { description: 'Bad Request' },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
          description: 'Forbidden',
        },
        '404': { description: 'Not Found' },
        '500': { description: 'Internal Server Error' },
      },
      security: [{ OAuth2: ['all'] }],
      summary: 'List collection articles',
      tags: ['collections'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          collection_id: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 5000,
                () => 'must be <= 5000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          page_size: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
                (value) => Number(value) <= 5000,
                () => 'must be <= 5000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/account/collections/:collection_id/articles',
    describeRoute({
      description:
        'Associate new articles with the collection. This will remove all already associated articles and add these new ones',
      operationId: 'private_collection_articles_replace',
      responses: {
        '205': {
          description: 'Reset Content',
          headers: {
            Location: {
              description: 'Location of list of articles',
              schema: { format: 'url', type: 'string' },
            },
          },
        },
        '400': { description: 'Bad Request' },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
          description: 'Forbidden',
        },
        '404': { description: 'Not Found' },
        '500': { description: 'Internal Server Error' },
      },
      security: [{ OAuth2: ['all'] }],
      summary: 'Replace collection articles',
      tags: ['collections'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          collection_id: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(ArticlesCreatorSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/account/collections/:collection_id/articles',
    describeRoute({
      description:
        'Associate new articles with the collection. This will add new articles to the list of already associated articles',
      operationId: 'private_collection_articles_add',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(LocationSchema)) } },
          description: 'Reset Content',
          headers: {
            Location: {
              description: 'Location of new articles',
              schema: { format: 'url', type: 'string' },
            },
          },
        },
        '400': { description: 'Bad Request' },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
          description: 'Forbidden',
        },
        '404': { description: 'Not Found' },
        '500': { description: 'Internal Server Error' },
      },
      security: [{ OAuth2: ['all'] }],
      summary: 'Add collection articles',
      tags: ['collections'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          collection_id: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(ArticlesCreatorSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/account/collections/:collection_id/articles/:article_id',
    describeRoute({
      description: 'De-associate article from collection',
      operationId: 'private_collection_article_delete',
      responses: {
        '204': { description: 'No Content' },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
          description: 'Forbidden',
        },
        '404': { description: 'Not Found' },
        '500': { description: 'Internal Server Error' },
      },
      security: [{ OAuth2: ['all'] }],
      summary: 'Delete collection article',
      tags: ['collections'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          collection_id: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          article_id: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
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
    '/account/collections/:collection_id/authors',
    describeRoute({
      description: 'List collection authors',
      operationId: 'private_collection_authors_list',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(AuthorSchema))) },
          },
          description: 'OK. Embargo for article',
        },
        '400': { description: 'Bad Request' },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
          description: 'Forbidden',
        },
        '404': { description: 'Not Found' },
        '500': { description: 'Internal Server Error' },
      },
      security: [{ OAuth2: ['all'] }],
      summary: 'List collection authors',
      tags: ['collections'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          collection_id: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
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
    '/account/collections/:collection_id/authors',
    describeRoute({
      description:
        'Associate new authors with the collection. This will remove all already associated authors and add these new ones',
      operationId: 'private_collection_authors_replace',
      responses: {
        '205': {
          description: 'Reset Content',
          headers: {
            Location: {
              description: 'Location of list of authors',
              schema: { format: 'url', type: 'string' },
            },
          },
        },
        '400': { description: 'Bad Request' },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
          description: 'Forbidden',
        },
        '404': { description: 'Not Found' },
        '500': { description: 'Internal Server Error' },
      },
      security: [{ OAuth2: ['all'] }],
      summary: 'Replace collection authors',
      tags: ['collections'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          collection_id: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(AuthorsCreatorSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/account/collections/:collection_id/authors',
    describeRoute({
      description:
        'Associate new authors with the collection. This will add new authors to the list of already associated authors',
      operationId: 'private_collection_authors_add',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(LocationSchema)) } },
          description: 'Reset Content',
          headers: {
            Location: {
              description: 'Location of list of authors',
              schema: { format: 'url', type: 'string' },
            },
          },
        },
        '400': { description: 'Bad Request' },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
          description: 'Forbidden',
        },
        '404': { description: 'Not Found' },
        '500': { description: 'Internal Server Error' },
      },
      security: [{ OAuth2: ['all'] }],
      summary: 'Add collection authors',
      tags: ['collections'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          collection_id: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(AuthorsCreatorSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/account/collections/:collection_id/authors/:author_id',
    describeRoute({
      description: 'Delete collection author',
      operationId: 'private_collection_author_delete',
      responses: {
        '204': { description: 'No Content' },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
          description: 'Forbidden',
        },
        '404': { description: 'Not Found' },
        '500': { description: 'Internal Server Error' },
      },
      security: [{ OAuth2: ['all'] }],
      summary: 'Delete collection author',
      tags: ['collections'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          collection_id: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          author_id: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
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
    '/account/collections/:collection_id/categories',
    describeRoute({
      description: 'List collection categories',
      operationId: 'private_collection_categories_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(CategorySchema))),
            },
          },
          description: 'OK. Categories list',
        },
        '400': { description: 'Bad Request' },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
          description: 'Forbidden',
        },
        '404': { description: 'Not Found' },
        '500': { description: 'Internal Server Error' },
      },
      security: [{ OAuth2: ['all'] }],
      summary: 'List collection categories',
      tags: ['collections'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          collection_id: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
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
    '/account/collections/:collection_id/categories',
    describeRoute({
      description:
        'Associate new categories with the collection. This will remove all already associated categories and add these new ones',
      operationId: 'private_collection_categories_replace',
      responses: {
        '205': {
          description: 'Reset Content',
          headers: {
            Location: {
              description: 'Location of list of categories',
              schema: { format: 'url', type: 'string' },
            },
          },
        },
        '400': { description: 'Bad Request' },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
          description: 'Forbidden',
        },
        '404': { description: 'Not Found' },
        '500': { description: 'Internal Server Error' },
      },
      security: [{ OAuth2: ['all'] }],
      summary: 'Replace collection categories',
      tags: ['collections'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          collection_id: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(CategoriesCreatorSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/account/collections/:collection_id/categories',
    describeRoute({
      description:
        'Associate new categories with the collection. This will add new categories to the list of already associated categories',
      operationId: 'private_collection_categories_add',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(LocationSchema)) } },
          description: 'Reset Content',
          headers: {
            Location: {
              description: 'Location of list of categories',
              schema: { format: 'url', type: 'string' },
            },
          },
        },
        '400': { description: 'Bad Request' },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
          description: 'Forbidden',
        },
        '404': { description: 'Not Found' },
        '500': { description: 'Internal Server Error' },
      },
      security: [{ OAuth2: ['all'] }],
      summary: 'Add collection categories',
      tags: ['collections'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          collection_id: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(CategoriesCreatorSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/account/collections/:collection_id/categories/:category_id',
    describeRoute({
      description: 'De-associate category from collection',
      operationId: 'private_collection_category_delete',
      responses: {
        '204': { description: 'No Content' },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
          description: 'Forbidden',
        },
        '404': { description: 'Not Found' },
        '500': { description: 'Internal Server Error' },
      },
      security: [{ OAuth2: ['all'] }],
      summary: 'Delete collection category',
      tags: ['collections'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          collection_id: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          category_id: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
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
    '/account/collections/:collection_id/private_links',
    describeRoute({
      description: 'List article private links',
      operationId: 'private_collection_private_links_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(PrivateLinkSchema))),
            },
          },
          description: 'OK. Collection private links',
        },
        '400': { description: 'Bad Request' },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
          description: 'Forbidden',
        },
        '404': { description: 'Not Found' },
        '500': { description: 'Internal Server Error' },
      },
      security: [{ OAuth2: ['all'] }],
      summary: 'List collection private links',
      tags: ['collections'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          collection_id: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/account/collections/:collection_id/private_links',
    describeRoute({
      description: 'Create new private link',
      operationId: 'private_collection_private_link_create',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PrivateLinkResponseSchema)) },
          },
          description: 'Created',
          headers: {
            Location: {
              description: 'Location of private link',
              schema: { format: 'url', type: 'string' },
            },
          },
        },
        '400': { description: 'Bad Request' },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
          description: 'Forbidden',
        },
        '404': { description: 'Not Found' },
        '500': { description: 'Internal Server Error' },
      },
      security: [{ OAuth2: ['all'] }],
      summary: 'Create collection private link',
      tags: ['collections'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          collection_id: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(CollectionPrivateLinkCreatorSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/account/collections/:collection_id/private_links/:link_id',
    describeRoute({
      description: 'Update existing private link for this collection',
      operationId: 'private_collection_private_link_update',
      responses: {
        '205': {
          description: 'Reset Content',
          headers: {
            Location: {
              description: 'Location of new private link',
              schema: { format: 'url', type: 'string' },
            },
          },
        },
        '400': { description: 'Bad Request' },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
          description: 'Forbidden',
        },
        '404': { description: 'Not Found' },
        '422': { description: 'Unprocessable Entity' },
        '500': { description: 'Internal Server Error' },
      },
      security: [{ OAuth2: ['all'] }],
      summary: 'Update collection private link',
      tags: ['collections'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          collection_id: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          link_id: Type.String(),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(CollectionPrivateLinkCreatorSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/account/collections/:collection_id/private_links/:link_id',
    describeRoute({
      description: 'Disable/delete private link for this collection',
      operationId: 'private_collection_private_link_delete',
      responses: {
        '204': { description: 'No Content' },
        '400': { description: 'Bad Request' },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
          description: 'Forbidden',
        },
        '404': { description: 'Not Found' },
        '500': { description: 'Internal Server Error' },
      },
      security: [{ OAuth2: ['all'] }],
      summary: 'Disable private link',
      tags: ['collections'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          collection_id: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          link_id: Type.String(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/account/collections/:collection_id/publish',
    describeRoute({
      description:
        'When a collection is published, a new public version will be generated. Any further updates to the collection will affect the private collection data. In order to make these changes publicly visible, an explicit publish operation is needed.',
      operationId: 'private_collection_publish',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(LocationSchema)) } },
          description: 'Created',
          headers: {
            Location: {
              description: 'Location of collection',
              schema: { format: 'link', type: 'string' },
            },
          },
        },
        '400': { description: 'Bad Request' },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
          description: 'Forbidden',
        },
        '500': { description: 'Internal Server Error' },
      },
      security: [{ OAuth2: ['all'] }],
      summary: 'Private Collection Publish',
      tags: ['collections'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          collection_id: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/account/collections/:collection_id/reserve_doi',
    describeRoute({
      description: 'Reserve DOI for collection',
      operationId: 'private_collection_reserve_doi',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CollectionDOISchema)) },
          },
          description: 'OK',
        },
        '400': { description: 'Bad Request' },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
          description: 'Forbidden',
        },
        '500': { description: 'Internal Server Error' },
      },
      security: [{ OAuth2: ['all'] }],
      summary: 'Private Collection Reserve DOI',
      tags: ['collections'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          collection_id: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/account/collections/:collection_id/reserve_handle',
    describeRoute({
      description: 'Reserve Handle for collection',
      operationId: 'private_collection_reserve_handle',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CollectionHandleSchema)) },
          },
          description: 'OK',
        },
        '400': { description: 'Bad Request' },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
          description: 'Forbidden',
        },
        '500': { description: 'Internal Server Error' },
      },
      security: [{ OAuth2: ['all'] }],
      summary: 'Private Collection Reserve Handle',
      tags: ['collections'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          collection_id: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/account/collections/:collection_id/resource',
    describeRoute({
      description: 'Edit collection resource data.',
      operationId: 'private_collection_resource',
      responses: {
        '205': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(LocationSchema)) } },
          description: 'Reset Content',
          headers: {
            Location: {
              description: 'Location for account collection details',
              schema: { format: 'link', type: 'string' },
            },
          },
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
          description: 'Forbidden',
        },
        '404': { description: 'Not Found' },
        '422': { description: 'Unprocessable Entity' },
      },
      security: [{ OAuth2: ['all'] }],
      summary: 'Private Collection Resource',
      tags: ['collections'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          collection_id: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(ResourceSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/account/funding/search',
    describeRoute({
      description: 'Search for fundings',
      operationId: 'private_funding_search',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(FundingInformationSchema))),
            },
          },
          description: 'OK. An array of funding information',
        },
        '400': { description: 'Bad Request' },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
          description: 'Forbidden',
        },
        '500': { description: 'Internal Server Error' },
      },
      security: [{ OAuth2: ['all'] }],
      summary: 'Search Funding',
      tags: ['other'],
    }),
    validator('json', toStandardSchemaV1(FundingSearchSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account/institution',
    describeRoute({
      description: 'Account institution details',
      operationId: 'private_institution_details',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InstitutionSchema)) },
          },
          description: 'OK. An array of institutions',
        },
        '400': { description: 'Bad Request' },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
          description: 'Forbidden',
        },
        '500': { description: 'Internal Server Error' },
      },
      security: [{ OAuth2: ['all'] }],
      summary: 'Private Account Institutions',
      tags: ['institutions'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account/institution/accounts',
    describeRoute({
      description:
        'Returns the accounts for which the account has administrative privileges (assigned and inherited).',
      operationId: 'private_institution_accounts_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(ShortAccountSchema))),
            },
          },
          description: 'OK. An array of Accounts',
        },
        '400': { description: 'Bad Request' },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
          description: 'Forbidden',
        },
        '500': { description: 'Internal Server Error' },
      },
      security: [{ OAuth2: ['all'] }],
      summary: 'Private Account Institution Accounts',
      tags: ['institutions'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 5000,
                () => 'must be <= 5000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          page_size: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
                (value) => Number(value) <= 5000,
                () => 'must be <= 5000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          is_active: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
                (value) => Number(value) <= 1,
                () => 'must be <= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          institution_user_id: Type.Optional(Type.String()),
          email: Type.Optional(Type.String()),
          id_lte: Type.Optional(
            Codec(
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
          ),
          id_gte: Type.Optional(
            Codec(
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
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/account/institution/accounts',
    describeRoute({
      description: 'Create a new Account by sending account information',
      operationId: 'private_institution_accounts_create',
      responses: {
        '201': { description: 'Created' },
        '400': { description: 'Bad Request' },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
          description: 'Forbidden',
        },
        '500': { description: 'Internal Server Error' },
      },
      security: [{ OAuth2: ['all'] }],
      summary: 'Create new Institution Account',
      tags: ['institutions'],
    }),
    validator('json', toStandardSchemaV1(AccountCreateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/account/institution/accounts/search',
    describeRoute({
      description:
        'Returns the accounts for which the account has administrative privileges (assigned and inherited).',
      operationId: 'private_institution_accounts_search',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(ShortAccountSchema))),
            },
          },
          description: 'OK. An array of Accounts',
        },
        '400': { description: 'Bad Request' },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
          description: 'Forbidden',
        },
        '500': { description: 'Internal Server Error' },
      },
      security: [{ OAuth2: ['all'] }],
      summary: 'Private Account Institution Accounts Search',
      tags: ['institutions'],
    }),
    validator('json', toStandardSchemaV1(InstitutionAccountsSearchSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/account/institution/accounts/:account_id',
    describeRoute({
      description: 'Update Institution Account',
      operationId: 'private_institution_accounts_update',
      responses: {
        '205': {
          description: 'Reset Content',
          headers: {
            Location: {
              description: 'Location of newly created article',
              schema: { format: 'link', type: 'string' },
            },
          },
        },
        '400': { description: 'Bad Request' },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
          description: 'Forbidden',
        },
        '404': { description: 'Not Found' },
        '500': { description: 'Internal Server Error' },
      },
      security: [{ OAuth2: ['all'] }],
      summary: 'Update Institution Account',
      tags: ['institutions'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(AccountUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account/institution/articles',
    describeRoute({
      description:
        'Get Articles from own institution. User must be administrator of the institution',
      operationId: 'private_institution_articles',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(ArticleSchema))) },
          },
          description: 'OK. An array of articles belonging to the institution',
        },
        '400': { description: 'Bad Request' },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
          description: 'Forbidden',
        },
        '500': { description: 'Internal Server Error' },
      },
      security: [{ OAuth2: ['all'] }],
      summary: 'Private Institution Articles',
      tags: ['institutions'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 5000,
                () => 'must be <= 5000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          page_size: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
                (value) => Number(value) <= 5000,
                () => 'must be <= 5000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          order: Type.Optional(
            Type.Union(
              [
                Type.Literal('published_date'),
                Type.Literal('modified_date'),
                Type.Literal('views'),
                Type.Literal('shares'),
                Type.Literal('downloads'),
                Type.Literal('cites'),
              ],
              { default: 'published_date' },
            ),
          ),
          order_direction: Type.Optional(
            Type.Union([Type.Literal('asc'), Type.Literal('desc')], { default: 'desc' }),
          ),
          published_since: Type.Optional(Type.String()),
          modified_since: Type.Optional(Type.String()),
          status: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          resource_doi: Type.Optional(Type.String()),
          item_type: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account/institution/custom_fields',
    describeRoute({
      description:
        'Returns the custom fields in the group the user belongs to, or the ones in the group specified, if the user has access.',
      operationId: 'custom_fields_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(ShortCustomFieldSchema))),
            },
          },
          description: 'OK. An array of custom fields',
        },
        '400': { description: 'Bad Request' },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
          description: 'Forbidden',
        },
        '500': { description: 'Internal Server Error' },
      },
      security: [{ OAuth2: ['all'] }],
      summary: 'Private account institution group custom fields',
      tags: ['institutions'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          group_id: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/account/institution/custom_fields/:custom_field_id/items/upload',
    describeRoute({
      description:
        'Uploads a CSV containing values for a specific custom field of type <b>dropdown_large_list</b>. More details in the <a href="#custom_fields">Custom Fields section</a>',
      operationId: 'custom_fields_upload',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({}, { examples: [{ code: 200, message: 'OK' }] })),
              ),
            },
          },
          description: 'OK',
        },
        '400': { description: 'Bad Request' },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
          description: 'Forbidden',
        },
        '409': { description: 'Conflict' },
        '500': { description: 'Internal Server Error' },
      },
      security: [{ OAuth2: ['all'] }],
      summary: 'Custom fields values files upload',
      tags: ['institutions'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          custom_field_id: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          external_file: Type.Optional(Type.String({ description: 'CSV file to be uploaded' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account/institution/embargo_options',
    describeRoute({
      description: 'Account institution embargo options details',
      operationId: 'private_institution_embargo_options_details',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(GroupEmbargoOptionsSchema))),
            },
          },
          description: 'OK. An array of embargo options',
        },
        '400': { description: 'Bad Request' },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
          description: 'Forbidden',
        },
        '500': { description: 'Internal Server Error' },
      },
      security: [{ OAuth2: ['all'] }],
      summary: 'Private Account Institution embargo options',
      tags: ['institutions'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account/institution/groups',
    describeRoute({
      description:
        'Returns the groups for which the account has administrative privileges (assigned and inherited).',
      operationId: 'private_institution_groups_list',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(GroupSchema))) },
          },
          description: 'OK. An array of Groups',
        },
        '400': { description: 'Bad Request' },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
          description: 'Forbidden',
        },
        '500': { description: 'Internal Server Error' },
      },
      security: [{ OAuth2: ['all'] }],
      summary: 'Private Account Institution Groups',
      tags: ['institutions'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account/institution/groups/:group_id/embargo_options',
    describeRoute({
      description: 'Account institution group embargo options details',
      operationId: 'private_group_embargo_options_details',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(GroupEmbargoOptionsSchema))),
            },
          },
          description: 'OK. An array of embargo options',
        },
        '400': { description: 'Bad Request' },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
          description: 'Forbidden',
        },
        '500': { description: 'Internal Server Error' },
      },
      security: [{ OAuth2: ['all'] }],
      summary: 'Private Account Institution Group Embargo Options',
      tags: ['institutions'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          group_id: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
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
    '/account/institution/review/:curation_id',
    describeRoute({
      description: 'Retrieve a certain curation review by its ID',
      operationId: 'account_institution_curation',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CurationDetailSchema)) },
          },
          description: 'OK. A curation review.',
        },
        '400': { description: 'Bad Request' },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
          description: 'Forbidden',
        },
        '404': { description: 'Not Found' },
        '500': { description: 'Internal Server Error' },
      },
      security: [{ OAuth2: ['all'] }],
      summary: 'Institution Curation Review',
      tags: ['institutions'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          curation_id: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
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
    '/account/institution/review/:curation_id/comments',
    describeRoute({
      description: "Retrieve a certain curation review's comments.",
      operationId: 'account_institution_curation_comments',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CurationCommentSchema)) },
          },
          description: "OK. A curation review's comments.",
        },
        '400': { description: 'Bad Request' },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
          description: 'Forbidden',
        },
        '404': { description: 'Not Found' },
        '500': { description: 'Internal Server Error' },
      },
      security: [{ OAuth2: ['all'] }],
      summary: 'Institution Curation Review Comments',
      tags: ['institutions'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          curation_id: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
                (value) => Number(value) <= 5000,
                () => 'must be <= 5000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/account/institution/review/:curation_id/comments',
    describeRoute({
      description: 'Add a new comment to the review.',
      responses: {
        '200': { description: 'OK.' },
        '400': { description: 'Bad Request' },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
          description: 'Forbidden',
        },
        '404': { description: 'Not Found' },
        '500': { description: 'Internal Server Error' },
      },
      security: [{ OAuth2: ['all'] }],
      summary: 'POST Institution Curation Review Comment',
      tags: ['institutions'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          curation_id: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(CurationCommentCreateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account/institution/reviews',
    describeRoute({
      description: 'Retrieve a list of curation reviews for this institution',
      operationId: 'account_institution_curations',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(CurationSchema)) } },
          description: 'OK. A list of curation reviews.',
        },
        '400': { description: 'Bad Request' },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
          description: 'Forbidden',
        },
        '404': { description: 'Not Found' },
        '500': { description: 'Internal Server Error' },
      },
      security: [{ OAuth2: ['all'] }],
      summary: 'Institution Curation Reviews',
      tags: ['institutions'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          group_id: Type.Optional(
            Codec(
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
          ),
          article_id: Type.Optional(
            Codec(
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
          ),
          status: Type.Optional(
            Type.Union([
              Type.Literal('pending'),
              Type.Literal('approved'),
              Type.Literal('rejected'),
              Type.Literal('closed'),
            ]),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
                (value) => Number(value) <= 5000,
                () => 'must be <= 5000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account/institution/roles',
    describeRoute({
      description: 'Returns the roles available for groups and the institution group.',
      operationId: 'private_institution_roles_list',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(RoleSchema))) },
          },
          description: 'OK. An array of Roles',
        },
        '400': { description: 'Bad Request' },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
          description: 'Forbidden',
        },
        '500': { description: 'Internal Server Error' },
      },
      security: [{ OAuth2: ['all'] }],
      summary: 'Private Account Institution Roles',
      tags: ['institutions'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account/institution/roles/:account_id',
    describeRoute({
      description: 'List Institution Account Group Roles',
      operationId: 'private_institution_account_group_roles',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AccountGroupRolesSchema)) },
          },
          description: 'OK. Account Group Roles',
        },
        '400': { description: 'Bad Request' },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
          description: 'Forbidden',
        },
        '404': { description: 'Not Found' },
        '500': { description: 'Internal Server Error' },
      },
      security: [{ OAuth2: ['all'] }],
      summary: 'List Institution Account Group Roles',
      tags: ['institutions'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/account/institution/roles/:account_id',
    describeRoute({
      description: 'Add Institution Account Group Roles',
      operationId: 'private_institution_account_group_roles_create',
      responses: {
        '201': { description: 'Created' },
        '400': { description: 'Bad Request' },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
          description: 'Forbidden',
        },
        '500': { description: 'Internal Server Error' },
      },
      security: [{ OAuth2: ['all'] }],
      summary: 'Add Institution Account Group Roles',
      tags: ['institutions'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(AccountGroupRolesCreateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/account/institution/roles/:account_id/:group_id/:role_id',
    describeRoute({
      description: 'Delete Institution Account Group Role',
      operationId: 'private_institution_account_group_role_delete',
      responses: {
        '204': { description: 'No Content' },
        '400': { description: 'Bad Request' },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
          description: 'Forbidden',
        },
        '404': { description: 'Not Found' },
        '500': { description: 'Internal Server Error' },
      },
      security: [{ OAuth2: ['all'] }],
      summary: 'Delete Institution Account Group Role',
      tags: ['institutions'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          group_id: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          role_id: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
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
    '/account/institution/users/:account_id',
    describeRoute({
      description: 'Retrieve institution user information using the account_id',
      operationId: 'private_account_institution_user',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(UserSchema)) } },
          description: 'OK. User representation',
        },
        '400': { description: 'Bad Request' },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
          description: 'Forbidden',
        },
        '404': { description: 'Not Found' },
        '500': { description: 'Internal Server Error' },
      },
      security: [{ OAuth2: ['all'] }],
      summary: 'Private Account Institution User',
      tags: ['institutions'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_id: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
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
    '/account/licenses',
    describeRoute({
      description:
        "This is a private endpoint that requires OAuth. It will return a list with figshare public licenses AND licenses defined for account's institution.",
      operationId: 'private_licenses_list',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(LicenseSchema))) },
          },
          description: 'OK. An array of personal licenses',
        },
        '400': { description: 'Bad Request' },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
          description: 'Forbidden',
        },
        '500': { description: 'Internal Server Error' },
      },
      security: [{ OAuth2: ['all'] }],
      summary: 'Private Account Licenses',
      tags: ['other'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account/projects',
    describeRoute({
      description: 'List private projects',
      operationId: 'private_projects_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(ProjectPrivateSchema))),
            },
          },
          description: 'OK. An array of projects',
        },
        '400': { description: 'Bad Request' },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
          description: 'Forbidden',
        },
        '500': { description: 'Internal Server Error' },
      },
      security: [{ OAuth2: ['all'] }],
      summary: 'Private Projects',
      tags: ['projects'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 5000,
                () => 'must be <= 5000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          page_size: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
                (value) => Number(value) <= 5000,
                () => 'must be <= 5000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          order: Type.Optional(
            Type.Union(
              [
                Type.Literal('published_date'),
                Type.Literal('modified_date'),
                Type.Literal('views'),
              ],
              { default: 'published_date' },
            ),
          ),
          order_direction: Type.Optional(
            Type.Union([Type.Literal('asc'), Type.Literal('desc')], { default: 'desc' }),
          ),
          storage: Type.Optional(Type.Union([Type.Literal('group'), Type.Literal('individual')])),
          roles: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/account/projects',
    describeRoute({
      description: 'Create a new project',
      operationId: 'private_project_create',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CreateProjectResponseSchema)),
            },
          },
          description: 'Created',
        },
        '400': { description: 'Bad Request' },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
          description: 'Forbidden',
        },
        '500': { description: 'Internal Server Error' },
      },
      security: [{ OAuth2: ['all'] }],
      summary: 'Create project',
      tags: ['projects'],
    }),
    validator('json', toStandardSchemaV1(ProjectCreateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/account/projects/search',
    describeRoute({
      description: 'Search inside the private projects',
      operationId: 'private_projects_search',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(ProjectPrivateSchema))),
            },
          },
          description: 'OK. An array of projects',
        },
        '400': { description: 'Bad Request' },
        '422': { description: 'Bad Request' },
        '500': { description: 'Internal Server Error' },
      },
      security: [],
      summary: 'Private Projects search',
      tags: ['projects'],
    }),
    validator('json', toStandardSchemaV1(ProjectsSearchSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account/projects/:project_id',
    describeRoute({
      description: 'View a private project',
      operationId: 'private_project_details',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ProjectCompletePrivateSchema)),
            },
          },
          description: 'OK. Project representation',
        },
        '400': { description: 'Bad Request' },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
          description: 'Forbidden',
        },
        '404': { description: 'Not Found' },
        '500': { description: 'Internal Server Error' },
      },
      security: [{ OAuth2: ['all'] }],
      summary: 'View project details',
      tags: ['projects'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          project_id: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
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
    '/account/projects/:project_id',
    describeRoute({
      description:
        'Updating an project by passing body parameters; request can also be made with the PATCH method.',
      operationId: 'private_project_update',
      responses: {
        '205': {
          description: 'Reset Content',
          headers: {
            Location: {
              description: 'Location of project',
              schema: { format: 'link', type: 'string' },
            },
          },
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
          description: 'Forbidden',
        },
        '404': { description: 'Not Found' },
        '500': { description: 'Internal Server Error' },
      },
      security: [{ OAuth2: ['all'] }],
      summary: 'Update project',
      tags: ['projects'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          project_id: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(ProjectUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/account/projects/:project_id',
    describeRoute({
      description:
        'A project can be deleted only if: - it is not public - it does not have public articles.\n\nWhen an individual project is deleted, all the articles are moved to my data of each owner.\n\nWhen a group project is deleted, all the articles and files are deleted as well. Only project owner, group admin and above can delete a project.\n',
      operationId: 'private_project_delete',
      responses: {
        '204': { description: 'No Content' },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
          description: 'Forbidden',
        },
        '404': { description: 'Not Found' },
        '500': { description: 'Internal Server Error' },
      },
      security: [{ OAuth2: ['all'] }],
      summary: 'Delete project',
      tags: ['projects'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          project_id: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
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
    '/account/projects/:project_id/articles',
    describeRoute({
      description: 'List project articles',
      operationId: 'private_project_articles_list',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(ArticleSchema))) },
          },
          description: 'OK. List of articles',
        },
        '400': { description: 'Bad Request' },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
          description: 'Forbidden',
        },
        '404': { description: 'Not Found' },
        '500': { description: 'Internal Server Error' },
      },
      security: [{ OAuth2: ['all'] }],
      summary: 'List project articles',
      tags: ['projects'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          project_id: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 5000,
                () => 'must be <= 5000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          page_size: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
                (value) => Number(value) <= 5000,
                () => 'must be <= 5000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/account/projects/:project_id/articles',
    describeRoute({
      description: 'Create a new Article and associate it with this project',
      operationId: 'private_project_articles_create',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(LocationWarningsSchema)) },
          },
          description: 'Created',
          headers: {
            Location: {
              description: 'Location of article',
              schema: { format: 'url', type: 'string' },
            },
          },
        },
        '400': { description: 'Bad Request' },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
          description: 'Forbidden',
        },
        '404': { description: 'Not Found' },
        '500': { description: 'Internal Server Error' },
      },
      security: [{ OAuth2: ['all'] }],
      summary: 'Create project article',
      tags: ['projects'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          project_id: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 5000,
                () => 'must be <= 5000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          page_size: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
                (value) => Number(value) <= 5000,
                () => 'must be <= 5000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(ArticleProjectCreateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account/projects/:project_id/articles/:article_id',
    describeRoute({
      description: 'Project article details',
      operationId: 'private_project_article_details',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProjectArticleSchema)) },
          },
          description: 'OK. Article representation',
        },
        '400': { description: 'Bad Request' },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
          description: 'Forbidden',
        },
        '404': { description: 'Not Found' },
        '500': { description: 'Internal Server Error' },
      },
      security: [{ OAuth2: ['all'] }],
      summary: 'Project article details',
      tags: ['projects'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          project_id: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          article_id: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/account/projects/:project_id/articles/:article_id',
    describeRoute({
      description: 'Delete project article',
      operationId: 'private_project_article_delete',
      responses: {
        '204': { description: 'No Content' },
        '400': { description: 'Bad Request' },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
          description: 'Forbidden',
        },
        '404': { description: 'Not Found' },
        '500': { description: 'Internal Server Error' },
      },
      security: [{ OAuth2: ['all'] }],
      summary: 'Delete project article',
      tags: ['projects'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          project_id: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          article_id: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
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
    '/account/projects/:project_id/articles/:article_id/files',
    describeRoute({
      description: 'List article files',
      operationId: 'private_project_article_files',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(PrivateFileSchema))),
            },
          },
          description: 'OK. List of files',
        },
        '400': { description: 'Bad Request' },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
          description: 'Forbidden',
        },
        '404': { description: 'Not Found' },
        '500': { description: 'Internal Server Error' },
      },
      security: [{ OAuth2: ['all'] }],
      summary: 'Project article list files',
      tags: ['projects'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          project_id: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          article_id: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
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
    '/account/projects/:project_id/articles/:article_id/files/:file_id',
    describeRoute({
      description: 'Project article file details',
      operationId: 'private_project_article_file',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PrivateFileSchema)) },
          },
          description: 'OK. File representation',
        },
        '400': { description: 'Bad Request' },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
          description: 'Forbidden',
        },
        '404': { description: 'Not Found' },
        '500': { description: 'Internal Server Error' },
      },
      security: [{ OAuth2: ['all'] }],
      summary: 'Project article file details',
      tags: ['projects'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          project_id: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          article_id: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          file_id: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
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
    '/account/projects/:project_id/collaborators',
    describeRoute({
      description: 'List Project collaborators and invited users',
      operationId: 'private_project_collaborators_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(ProjectCollaboratorSchema))),
            },
          },
          description: 'OK. List of Collaborators',
        },
        '400': { description: 'Bad Request' },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
          description: 'Forbidden',
        },
        '404': { description: 'Not Found' },
        '500': { description: 'Internal Server Error' },
      },
      security: [{ OAuth2: ['all'] }],
      summary: 'List project collaborators',
      tags: ['projects'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          project_id: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/account/projects/:project_id/collaborators',
    describeRoute({
      description: 'Invite users to collaborate on project or view the project',
      operationId: 'private_project_collaborators_invite',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ResponseMessageSchema)) },
          },
          description: 'Created',
        },
        '400': { description: 'Bad Request' },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
          description: 'Forbidden',
        },
        '404': { description: 'Not Found' },
        '500': { description: 'Internal Server Error' },
      },
      security: [{ OAuth2: ['all'] }],
      summary: 'Invite project collaborators',
      tags: ['projects'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          project_id: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(ProjectCollaboratorInviteSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/account/projects/:project_id/collaborators/:user_id',
    describeRoute({
      description: 'Remove project collaborator',
      operationId: 'private_project_collaborator__Delete',
      responses: {
        '204': { description: 'OK' },
        '400': { description: 'Bad Request' },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
          description: 'Forbidden',
        },
        '404': { description: 'Not Found' },
        '500': { description: 'Internal Server Error' },
      },
      security: [{ OAuth2: ['all'] }],
      summary: 'Remove project collaborator',
      tags: ['projects'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          project_id: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          user_id: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/account/projects/:project_id/leave',
    describeRoute({
      description: "Please note: project's owner cannot leave the project.",
      operationId: 'private_project_leave',
      responses: {
        '204': { description: 'No Content' },
        '400': { description: 'Bad Request' },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
          description: 'Forbidden',
        },
        '404': { description: 'Not Found' },
        '500': { description: 'Internal Server Error' },
      },
      security: [{ OAuth2: ['all'] }],
      summary: 'Private Project Leave',
      tags: ['projects'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          project_id: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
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
    '/account/projects/:project_id/notes',
    describeRoute({
      description: 'List project notes',
      operationId: 'private_project_notes_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(ProjectNoteSchema))),
            },
          },
          description: 'OK. List of project notes',
        },
        '400': { description: 'Bad Request' },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
          description: 'Forbidden',
        },
        '404': { description: 'Not Found' },
        '500': { description: 'Internal Server Error' },
      },
      security: [{ OAuth2: ['all'] }],
      summary: 'List project notes',
      tags: ['projects'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          project_id: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 5000,
                () => 'must be <= 5000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          page_size: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
                (value) => Number(value) <= 5000,
                () => 'must be <= 5000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/account/projects/:project_id/notes',
    describeRoute({
      description: 'Create a new project note',
      operationId: 'private_project_notes_create',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(LocationSchema)) } },
          description: 'Created',
          headers: {
            Location: { description: 'Location note', schema: { format: 'url', type: 'string' } },
          },
        },
        '400': { description: 'Bad Request' },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
          description: 'Forbidden',
        },
        '404': { description: 'Not Found' },
        '500': { description: 'Internal Server Error' },
      },
      security: [{ OAuth2: ['all'] }],
      summary: 'Create project note',
      tags: ['projects'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          project_id: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(ProjectNoteCreateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account/projects/:project_id/notes/:note_id',
    describeRoute({
      operationId: 'private_project_note',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProjectNotePrivateSchema)) },
          },
          description: 'OK. Note representation',
        },
        '400': { description: 'Bad Request' },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
          description: 'Forbidden',
        },
        '404': { description: 'Not Found' },
        '500': { description: 'Internal Server Error' },
      },
      security: [{ OAuth2: ['all'] }],
      summary: 'Project note details',
      tags: ['projects'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          project_id: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          note_id: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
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
    '/account/projects/:project_id/notes/:note_id',
    describeRoute({
      operationId: 'private_project_note_update',
      responses: {
        '205': {
          description: 'Reset Content',
          headers: {
            Location: { description: 'Location note', schema: { format: 'url', type: 'string' } },
          },
        },
        '400': { description: 'Bad Request' },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
          description: 'Forbidden',
        },
        '404': { description: 'Not Found' },
        '500': { description: 'Internal Server Error' },
      },
      security: [{ OAuth2: ['all'] }],
      summary: 'Update project note',
      tags: ['projects'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          project_id: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          note_id: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(ProjectNoteCreateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/account/projects/:project_id/notes/:note_id',
    describeRoute({
      operationId: 'private_project_note_delete',
      responses: {
        '204': { description: 'No Content' },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
          description: 'Forbidden',
        },
        '404': { description: 'Not Found' },
        '500': { description: 'Internal Server Error' },
      },
      security: [{ OAuth2: ['all'] }],
      summary: 'Delete project note',
      tags: ['projects'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          project_id: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          note_id: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/account/projects/:project_id/publish',
    describeRoute({
      description: 'Publish a project. Possible after all items inside it are public',
      operationId: 'private_project_publish',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ResponseMessageSchema)) },
          },
          description: 'OK',
        },
        '400': { description: 'Bad Request' },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ErrorMessageSchema)) },
          },
          description: 'Forbidden',
        },
        '404': { description: 'Not Found' },
        '500': { description: 'Internal Server Error' },
      },
      security: [{ OAuth2: ['all'] }],
      summary: 'Private Project Publish',
      tags: ['projects'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          project_id: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
