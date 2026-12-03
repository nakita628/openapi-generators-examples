import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  ArticleSchema,
  ArticleListSchema,
  ArticleSearchResponseSchema,
  ArticleVersionSchema,
  ArticleVersionListSchema,
  CreateArticleRequestSchema,
  DeletedArticleObjectSchema,
  ErrorSchema,
  IntercomVersionSchema,
  TagSchema,
  PublishArticleDraftRequestSchema,
  UpdateArticleRequestSchema,
  UnauthorizedResponse,
  ObjectNotFoundResponse,
} from '../components'

export const articlesHandler = new Hono()
  .get(
    '/articles',
    describeRoute({
      summary: 'List all articles',
      tags: ['Articles'],
      operationId: 'listArticles',
      description:
        "You can fetch a list of all articles by making a GET request to `https://api.intercom.io/articles`.\n\n> 📘 How are the articles sorted and ordered?\n>\n> Articles will be returned in descending order on the `updated_at` attribute. This means if you need to iterate through results then we'll show the most recently updated articles first.\n\nRequires the `read_articles_scope` or `create_update_articles` OAuth scope.\n",
      responses: {
        '200': {
          description: 'successful',
          content: {
            'application/json': {
              examples: {
                successful: {
                  value: {
                    type: 'list',
                    pages: { type: 'pages', page: 1, per_page: 25, total_pages: 1 },
                    total_count: 1,
                    data: [
                      {
                        id: '39',
                        type: 'article',
                        workspace_id: 'this_is_an_id64_that_should_be_at_least_4',
                        parent_ids: [],
                        folder_id: null,
                        tags: { type: 'tag.list', tags: [] },
                        exclude_from_article_suggestions: false,
                        help_center_audience: 'everyone',
                        scheduled_publish_at: null,
                        scheduled_unpublish_at: null,
                        content_id: '61',
                        title: 'This is the article title',
                        description: '',
                        body: '',
                        body_markdown: '',
                        author_id: 991267492,
                        state: 'published',
                        created_at: 1734537283,
                        updated_at: 1734537283,
                        url: 'http://help-center.test/myapp-64/en/articles/39-this-is-the-article-title',
                        audience_ids: [],
                        ai_chatbot_availability: true,
                        ai_copilot_availability: true,
                        ai_sales_agent_availability: true,
                        created_by_id: 5017691,
                        updated_by_id: 5017691,
                        has_unpublished_changes: false,
                        draft_updated_at: null,
                      },
                    ],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ArticleListSchema)),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              examples: {
                'Per page too large': {
                  value: {
                    type: 'error.list',
                    request_id: 'ea1a3101-3e36-5689-ada2-68bd7a32748a',
                    errors: [{ code: 'parameter_invalid', message: 'Per Page is too big' }],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': {
              examples: {
                Unauthorized: {
                  value: {
                    type: 'error.list',
                    request_id: '2e760b85-9020-471b-89dc-f579ec8a0104',
                    errors: [{ code: 'unauthorized', message: 'Access Token Invalid' }],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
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
              .check(Schema.isInt()),
          ),
          per_page: Schema.optionalKey(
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
              .check(Schema.isInt(), Schema.isLessThanOrEqualTo(250)),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/articles',
    describeRoute({
      summary: 'Create an article',
      tags: ['Articles'],
      operationId: 'createArticle',
      description:
        "You can create a new article by making a POST request to `https://api.intercom.io/articles`.\n\n> 📘 Tags are managed separately\n>\n> Tags are returned in article responses but cannot be set in the request body. To add or remove an article's tags, use the `POST /articles/{article_id}/tags` and `DELETE /articles/{article_id}/tags/{id}` endpoints.\n\nRequires the `read_write_articles_scope` or `create_update_articles` OAuth scope.\n",
      responses: {
        '200': {
          description: 'article created',
          content: {
            'application/json': {
              examples: {
                'article created': {
                  value: {
                    id: '42',
                    type: 'article',
                    workspace_id: 'this_is_an_id68_that_should_be_at_least_4',
                    parent_ids: [145],
                    folder_id: null,
                    statistics: {
                      type: 'article_statistics',
                      views: 0,
                      conversations: 0,
                      reactions: 0,
                      happy_reaction_percentage: 0,
                      neutral_reaction_percentage: 0,
                      sad_reaction_percentage: 0,
                      fin_involvements: 0,
                      fin_resolutions: 0,
                      fin_resolution_rate: 0,
                    },
                    tags: { type: 'tag.list', tags: [] },
                    exclude_from_article_suggestions: false,
                    help_center_audience: 'everyone',
                    scheduled_publish_at: null,
                    scheduled_unpublish_at: null,
                    content_id: '69',
                    title: 'Thanks for everything',
                    description: 'Description of the Article',
                    body: '<p class="no-margin">Body of the Article</p>',
                    body_markdown: 'Body of the Article\n',
                    author_id: 991267497,
                    state: 'published',
                    created_at: 1734537288,
                    updated_at: 1734537288,
                    url: 'http://help-center.test/myapp-68/en/articles/42-thanks-for-everything',
                    audience_ids: [],
                    ai_chatbot_availability: true,
                    ai_copilot_availability: true,
                    ai_sales_agent_availability: true,
                    created_by_id: 5017691,
                    updated_by_id: 5017691,
                    has_unpublished_changes: false,
                    draft_updated_at: null,
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ArticleSchema)),
            },
          },
        },
        '400': {
          description:
            'Bad Request. A JSON request whose body is an empty object returns `400` with no response body.',
          content: {
            'application/json': {
              examples: {
                'Bad Request': {
                  value: {
                    type: 'error.list',
                    request_id: 'e522ca8a-cd15-404e-84b3-7f7536003d4a',
                    errors: [
                      {
                        code: 'parameter_not_found',
                        message:
                          'author_id must be in the main body or default locale translated_content object',
                      },
                    ],
                  },
                },
                'Missing title': {
                  value: {
                    type: 'error.list',
                    request_id: 'b052ee5c-f602-5d9a-8356-94544cd9b12a',
                    errors: [
                      { code: 'parameter_not_found', message: 'Title is a required parameter' },
                    ],
                  },
                },
                'Unsupported locale': {
                  value: {
                    type: 'error.list',
                    request_id: '00e07e24-9182-5d6a-8830-4a977fd902c9',
                    errors: [{ code: 'data_invalid', message: "Locale 'xx' isn't supported." }],
                  },
                },
                'Collection not found': {
                  value: {
                    type: 'error.list',
                    request_id: '4c9f130d-bfb7-5cab-9a98-7c9fa6650ea9',
                    errors: [{ code: 'parameter_invalid', message: 'Collection not found' }],
                  },
                },
                'Publish time in the past': {
                  value: {
                    type: 'error.list',
                    request_id: 'b0015de0-8628-523f-bca1-780ed3bdcc75',
                    errors: [
                      {
                        code: 'parameter_invalid',
                        message: 'scheduled_publish_at must be in the future',
                      },
                    ],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': {
              examples: {
                Unauthorized: {
                  value: {
                    type: 'error.list',
                    request_id: '85e91429-72df-4e69-8a12-b55793dff59f',
                    errors: [{ code: 'unauthorized', message: 'Access Token Invalid' }],
                  },
                },
                'Author not authorised': {
                  value: {
                    type: 'error.list',
                    request_id: '4be1f5b3-3590-5eb7-83df-6d852559f097',
                    errors: [
                      {
                        code: 'action_forbidden',
                        message: 'author_id 991267497 is not authorised on this workspace',
                      },
                    ],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '404': {
          description:
            'Not found: the author, an audience, the folder or a collection in `parent_ids` does not exist.',
          content: {
            'application/json': {
              examples: {
                'Author not found': {
                  value: {
                    type: 'error.list',
                    request_id: 'e1650d39-7d30-554f-aeb1-b4aa32837f1a',
                    errors: [{ code: 'not_found', message: 'Admin not found' }],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity',
          content: {
            'application/json': {
              examples: {
                'Body and body_markdown both provided': {
                  value: {
                    type: 'error.list',
                    request_id: 'a560a2a1-1b69-5178-8953-b3d8c982eb29',
                    errors: [
                      {
                        code: 'parameter_invalid',
                        message:
                          'body and body_markdown are mutually exclusive - please provide only one',
                      },
                    ],
                  },
                },
                'Invalid availability value': {
                  value: {
                    type: 'error.list',
                    request_id: '3a0b96f7-6f76-5b2e-899a-776192cb6235',
                    errors: [
                      {
                        code: 'parameter_invalid',
                        message: 'ai_chatbot_availability must be true or false',
                      },
                    ],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(CreateArticleRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/articles/:article_id',
    describeRoute({
      summary: 'Retrieve an article',
      tags: ['Articles'],
      operationId: 'retrieveArticle',
      description:
        'You can fetch the details of a single article by making a GET request to `https://api.intercom.io/articles/<id>`.\n\nRequires the `read_articles_scope` or `create_update_articles` OAuth scope.\n',
      responses: {
        '200': {
          description: 'Article found',
          content: {
            'application/json': {
              examples: {
                'Article found': {
                  value: {
                    id: '45',
                    type: 'article',
                    workspace_id: 'this_is_an_id74_that_should_be_at_least_4',
                    parent_ids: [],
                    folder_id: null,
                    statistics: {
                      type: 'article_statistics',
                      views: 0,
                      conversations: 0,
                      reactions: 0,
                      happy_reaction_percentage: 0,
                      neutral_reaction_percentage: 0,
                      sad_reaction_percentage: 0,
                      fin_involvements: 0,
                      fin_resolutions: 0,
                      fin_resolution_rate: 0,
                    },
                    tags: { type: 'tag.list', tags: [] },
                    exclude_from_article_suggestions: false,
                    help_center_audience: 'everyone',
                    scheduled_publish_at: null,
                    scheduled_unpublish_at: null,
                    content_id: '73',
                    title: 'This is the article title',
                    description: '',
                    body: '',
                    body_markdown: '',
                    author_id: 991267502,
                    state: 'published',
                    created_at: 1734537292,
                    updated_at: 1734537292,
                    url: 'http://help-center.test/myapp-74/en/articles/45-this-is-the-article-title',
                    audience_ids: [],
                    ai_chatbot_availability: true,
                    ai_copilot_availability: true,
                    ai_sales_agent_availability: true,
                    created_by_id: 5017691,
                    updated_by_id: 5017691,
                    has_unpublished_changes: false,
                    draft_updated_at: null,
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ArticleSchema)),
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': {
              examples: {
                Unauthorized: {
                  value: {
                    type: 'error.list',
                    request_id: '2eab07fb-5092-49a4-ba74-44094f31f264',
                    errors: [{ code: 'unauthorized', message: 'Access Token Invalid' }],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '404': {
          description: 'Article not found',
          content: {
            'application/json': {
              examples: {
                'Article not found': {
                  value: {
                    type: 'error.list',
                    request_id: '79abd27a-1bfb-42ec-a404-5728c76ba773',
                    errors: [{ code: 'not_found', message: 'Resource Not Found' }],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          article_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/articles/:article_id',
    describeRoute({
      summary: 'Update an article',
      tags: ['Articles'],
      operationId: 'updateArticle',
      description:
        "You can update the details of a single article by making a PUT request to `https://api.intercom.io/articles/<id>`.\n\n> 📘 Tags are managed separately\n>\n> Tags are returned in article responses but cannot be set in the request body. To add or remove an article's tags, use the `POST /articles/{article_id}/tags` and `DELETE /articles/{article_id}/tags/{id}` endpoints.\n\nRequires the `read_write_articles_scope` or `create_update_articles` OAuth scope.\n",
      responses: {
        '200': {
          description: 'successful',
          content: {
            'application/json': {
              examples: {
                successful: {
                  value: {
                    id: '48',
                    type: 'article',
                    workspace_id: 'this_is_an_id80_that_should_be_at_least_4',
                    parent_ids: [],
                    folder_id: null,
                    statistics: {
                      type: 'article_statistics',
                      views: 0,
                      conversations: 0,
                      reactions: 0,
                      happy_reaction_percentage: 0,
                      neutral_reaction_percentage: 0,
                      sad_reaction_percentage: 0,
                      fin_involvements: 0,
                      fin_resolutions: 0,
                      fin_resolution_rate: 0,
                    },
                    tags: { type: 'tag.list', tags: [] },
                    exclude_from_article_suggestions: false,
                    help_center_audience: 'everyone',
                    scheduled_publish_at: null,
                    scheduled_unpublish_at: null,
                    content_id: '79',
                    title: 'Christmas is here!',
                    description: '',
                    body: '<p class="no-margin">New gifts in store for the jolly season</p>',
                    body_markdown: 'New gifts in store for the jolly season\n',
                    author_id: 991267508,
                    state: 'published',
                    created_at: 1734537297,
                    updated_at: 1734537298,
                    url: 'http://help-center.test/myapp-80/en/articles/48-christmas-is-here',
                    audience_ids: [],
                    ai_chatbot_availability: true,
                    ai_copilot_availability: true,
                    ai_sales_agent_availability: true,
                    created_by_id: 5017691,
                    updated_by_id: 5017691,
                    has_unpublished_changes: false,
                    draft_updated_at: null,
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ArticleSchema)),
            },
          },
        },
        '400': {
          description:
            'Bad Request. A JSON request whose body is an empty object returns `400` with no response body.',
          content: {
            'application/json': {
              examples: {
                'Publish and unpublish in the same request': {
                  value: {
                    type: 'error.list',
                    request_id: '884b59c8-2bae-51de-b300-e9b78dfa793c',
                    errors: [
                      {
                        code: 'parameter_invalid',
                        message: 'Cannot schedule a publish and unpublish in the same request',
                      },
                    ],
                  },
                },
                'Publish time in the past': {
                  value: {
                    type: 'error.list',
                    request_id: '9936f252-ad05-5bf2-b681-c94d83904f71',
                    errors: [
                      {
                        code: 'parameter_invalid',
                        message: 'scheduled_publish_at must be in the future',
                      },
                    ],
                  },
                },
                'Unpublish on an article that is not published': {
                  value: {
                    type: 'error.list',
                    request_id: '4d09d60a-6f62-5b5e-b71a-92c949fad184',
                    errors: [
                      {
                        code: 'parameter_invalid',
                        message:
                          'Cannot schedule an unpublish on an article that is not currently published',
                      },
                    ],
                  },
                },
                'Unsupported locale': {
                  value: {
                    type: 'error.list',
                    request_id: 'bf534ebb-919e-5f80-91d0-35de1deffc4a',
                    errors: [{ code: 'data_invalid', message: "Locale 'xx' isn't supported." }],
                  },
                },
                'Collection not found': {
                  value: {
                    type: 'error.list',
                    request_id: 'f1c380ad-c52e-50ba-a678-70a258799efe',
                    errors: [{ code: 'parameter_invalid', message: 'Collection not found' }],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': {
              examples: {
                Unauthorized: {
                  value: {
                    type: 'error.list',
                    request_id: 'd1ea223d-bb62-42e3-8bcf-30fdcf7dbd99',
                    errors: [{ code: 'unauthorized', message: 'Access Token Invalid' }],
                  },
                },
                'Author not authorised': {
                  value: {
                    type: 'error.list',
                    request_id: 'f62b30e2-5b2e-561d-b1e8-01a84a380ee2',
                    errors: [
                      {
                        code: 'action_forbidden',
                        message: 'author_id 991267508 is not authorised on this workspace',
                      },
                    ],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '404': {
          description: 'Article Not Found',
          content: {
            'application/json': {
              examples: {
                'Article Not Found': {
                  value: {
                    type: 'error.list',
                    request_id: 'f9adccb2-9fca-4b87-bbb7-65f2af5e1d78',
                    errors: [{ code: 'not_found', message: 'Resource Not Found' }],
                  },
                },
                'Author not found': {
                  value: {
                    type: 'error.list',
                    request_id: 'da7836a0-95a1-5926-969c-6bc26f5a6633',
                    errors: [{ code: 'not_found', message: 'Admin not found' }],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity',
          content: {
            'application/json': {
              examples: {
                'Body and body_markdown both provided': {
                  value: {
                    type: 'error.list',
                    request_id: '2ee5920d-5fd3-5adc-8a58-d3e0cf3723c1',
                    errors: [
                      {
                        code: 'parameter_invalid',
                        message:
                          'body and body_markdown are mutually exclusive - please provide only one',
                      },
                    ],
                  },
                },
                'Invalid availability value': {
                  value: {
                    type: 'error.list',
                    request_id: 'f504af40-1675-56e1-8d06-28eae3412526',
                    errors: [
                      {
                        code: 'parameter_invalid',
                        message: 'ai_chatbot_availability must be true or false',
                      },
                    ],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          article_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(UpdateArticleRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/articles/:article_id',
    describeRoute({
      summary: 'Delete an article',
      tags: ['Articles'],
      operationId: 'deleteArticle',
      description:
        'You can delete a single article by making a DELETE request to `https://api.intercom.io/articles/<id>`.\n\nRequires the `read_write_articles_scope` OAuth scope.\n',
      responses: {
        '200': {
          description: 'successful',
          content: {
            'application/json': {
              examples: { successful: { value: { id: '51', object: 'article', deleted: true } } },
              schema: resolver(Schema.toStandardSchemaV1(DeletedArticleObjectSchema)),
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': {
              examples: {
                Unauthorized: {
                  value: {
                    type: 'error.list',
                    request_id: 'c6e86ce8-9402-4196-89c5-f1b2912b4bac',
                    errors: [{ code: 'unauthorized', message: 'Access Token Invalid' }],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '404': {
          description: 'Article Not Found',
          content: {
            'application/json': {
              examples: {
                'Article Not Found': {
                  value: {
                    type: 'error.list',
                    request_id: 'afe37506-cc48-4727-8068-ae7ff0e7b0e3',
                    errors: [{ code: 'not_found', message: 'Resource Not Found' }],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity',
          content: {
            'application/json': {
              examples: {
                'Article has dependent procedures': {
                  value: {
                    type: 'error.list',
                    request_id: 'd3212011-eabc-5be0-8011-9eb5ff048813',
                    errors: [
                      {
                        code: 'content_has_procedure_dependencies',
                        message: 'Article has dependent procedures and cannot be deleted',
                      },
                    ],
                  },
                },
                'Article is referenced elsewhere': {
                  value: {
                    type: 'error.list',
                    request_id: 'ade54c49-399e-52cd-8cc7-951307c40e06',
                    errors: [
                      {
                        code: 'dependent_references_blocked',
                        message:
                          'Can\'t delete this public article because it is used by "Refund policy" in Main Fin. Remove those references first.',
                      },
                    ],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          article_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/articles/:id/draft',
    describeRoute({
      summary: 'Retrieve an article draft',
      tags: ['Articles'],
      operationId: 'retrieveArticleDraft',
      description:
        "Fetch the staged draft of a published article by making a GET request to\n`https://api.intercom.io/articles/<id>/draft`. The response is the article\nrendered with its draft content, leaving the live article untouched.\n\nA draft exists only when a published article has unpublished changes staged\non top of it. Returns `404` with an empty response body when the article\nhas no staged draft. An article ID that doesn't exist returns a `404` with\nthe standard error body.\n\nRequires the `read_articles_scope` or `create_update_articles` OAuth scope.\n",
      responses: {
        '200': {
          description: 'Article draft found',
          content: {
            'application/json': {
              examples: {
                'Article draft found': {
                  value: {
                    id: '45',
                    type: 'article',
                    workspace_id: 'this_is_an_id74_that_should_be_at_least_4',
                    parent_ids: [],
                    folder_id: null,
                    statistics: {
                      type: 'article_statistics',
                      views: 0,
                      conversations: 0,
                      reactions: 0,
                      happy_reaction_percentage: 0,
                      neutral_reaction_percentage: 0,
                      sad_reaction_percentage: 0,
                      fin_involvements: 0,
                      fin_resolutions: 0,
                      fin_resolution_rate: 0,
                    },
                    tags: { type: 'tag.list', tags: [] },
                    exclude_from_article_suggestions: false,
                    help_center_audience: 'everyone',
                    scheduled_publish_at: null,
                    scheduled_unpublish_at: null,
                    content_id: '73',
                    title: 'This is the draft title',
                    description: '',
                    body: '<p class="no-margin">Unpublished changes staged as a draft</p>',
                    body_markdown: 'Unpublished changes staged as a draft\n',
                    author_id: 991267502,
                    state: 'published',
                    created_at: 1734537292,
                    updated_at: 1734537292,
                    url: 'http://help-center.test/myapp-74/en/articles/45-this-is-the-article-title',
                    audience_ids: [],
                    ai_chatbot_availability: true,
                    ai_copilot_availability: true,
                    ai_sales_agent_availability: true,
                    created_by_id: 5017691,
                    updated_by_id: 5017691,
                    has_unpublished_changes: true,
                    draft_updated_at: 1734537292,
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ArticleSchema)),
            },
          },
        },
        '401': UnauthorizedResponse,
        '404': ObjectNotFoundResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/articles/:id/draft',
    describeRoute({
      summary: 'Stage an article draft',
      tags: ['Articles'],
      operationId: 'stageArticleDraft',
      description:
        'Stage changes to a published article as a draft by making a PUT request to\n`https://api.intercom.io/articles/<id>/draft`. The live article remains\nunchanged until the draft is published.\n\nThe article must already be published; staging a draft on an article that\nhas never been published returns `422`. That `422` has the short body\n`{ "errors": [{ "message": "...", "status": 422 }] }`, with no `type`,\n`request_id` or `code`. Other `422` errors use the standard error format.\n\nOnly text content is staged: `title`, `description`, `body` or\n`body_markdown`, and `author_id`, including per-locale values in\n`translated_content`. Any other field in the request body, such as `state`,\n`parent_id`, `folder_id`, `audience_ids`, the AI availability fields or the\nscheduling fields, is still validated but not applied, so the live article is left untouched. The\nscheduling, state and placement notes on the request schema\'s other fields\ndo not apply to this endpoint, because those fields are not applied.\n\nRequires the `read_write_articles_scope` or `create_update_articles` OAuth scope.\n',
      responses: {
        '200': {
          description: 'Draft staged',
          content: {
            'application/json': {
              examples: {
                'Draft staged': {
                  value: {
                    id: '48',
                    type: 'article',
                    workspace_id: 'this_is_an_id80_that_should_be_at_least_4',
                    parent_ids: [],
                    folder_id: null,
                    statistics: {
                      type: 'article_statistics',
                      views: 0,
                      conversations: 0,
                      reactions: 0,
                      happy_reaction_percentage: 0,
                      neutral_reaction_percentage: 0,
                      sad_reaction_percentage: 0,
                      fin_involvements: 0,
                      fin_resolutions: 0,
                      fin_resolution_rate: 0,
                    },
                    tags: { type: 'tag.list', tags: [] },
                    exclude_from_article_suggestions: false,
                    help_center_audience: 'everyone',
                    scheduled_publish_at: null,
                    scheduled_unpublish_at: null,
                    content_id: '79',
                    title: 'Christmas is here!',
                    description: '',
                    body: '<p class="no-margin">New gifts in store for the jolly season</p>',
                    body_markdown: 'New gifts in store for the jolly season\n',
                    author_id: 991267508,
                    state: 'published',
                    created_at: 1734537297,
                    updated_at: 1734537298,
                    url: 'http://help-center.test/myapp-80/en/articles/48-christmas-is-here',
                    audience_ids: [],
                    ai_chatbot_availability: true,
                    ai_copilot_availability: true,
                    ai_sales_agent_availability: true,
                    created_by_id: 5017691,
                    updated_by_id: 5017691,
                    has_unpublished_changes: true,
                    draft_updated_at: 1734537298,
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ArticleSchema)),
            },
          },
        },
        '401': UnauthorizedResponse,
        '404': ObjectNotFoundResponse,
        '422': {
          description: 'Article is not published, or a requested locale is not published',
          content: {
            'application/json': {
              examples: {
                'Article not published': {
                  value: {
                    errors: [
                      {
                        message: 'Article must be published before a draft can be staged',
                        status: 422,
                      },
                    ],
                  },
                },
                'Locale not published': {
                  value: {
                    type: 'error.list',
                    request_id: '6f3c2b1a-2d4e-4f6a-9b8c-1a2b3c4d5e6f',
                    errors: [
                      {
                        code: 'parameter_invalid',
                        message:
                          'Cannot stage a draft for locale(s) that are not published on the article: fr',
                      },
                    ],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(UpdateArticleRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/articles/:id/draft/publish',
    describeRoute({
      summary: 'Publish an article draft',
      tags: ['Articles'],
      operationId: 'publishArticleDraft',
      description:
        'Publish a staged draft by making a POST request to\n`https://api.intercom.io/articles/<id>/draft/publish`, promoting the draft\ncontent to live.\n\nOn a single-language workspace no body is required. On a multilingual\nworkspace you must list which locales to publish via the `locales` array;\nomitting it returns `422`. Returns `422` when there is no staged draft to\npublish, or when a requested locale has no pending changes.\n\nThe `422` for no staged draft has the short body\n`{ "errors": [{ "message": "...", "status": 422 }] }`, with no `type`,\n`request_id` or `code`. The other `422` errors use the standard error format.\n\nRequires the `read_write_articles_scope` or `create_update_articles` OAuth scope.\n',
      responses: {
        '200': {
          description: 'Draft published',
          content: {
            'application/json': {
              examples: {
                'Draft published': {
                  value: {
                    id: '48',
                    type: 'article',
                    workspace_id: 'this_is_an_id80_that_should_be_at_least_4',
                    parent_ids: [],
                    folder_id: null,
                    statistics: {
                      type: 'article_statistics',
                      views: 0,
                      conversations: 0,
                      reactions: 0,
                      happy_reaction_percentage: 0,
                      neutral_reaction_percentage: 0,
                      sad_reaction_percentage: 0,
                      fin_involvements: 0,
                      fin_resolutions: 0,
                      fin_resolution_rate: 0,
                    },
                    tags: { type: 'tag.list', tags: [] },
                    exclude_from_article_suggestions: false,
                    help_center_audience: 'everyone',
                    scheduled_publish_at: null,
                    scheduled_unpublish_at: null,
                    content_id: '79',
                    title: 'Christmas is here!',
                    description: '',
                    body: '<p class="no-margin">New gifts in store for the jolly season</p>',
                    body_markdown: 'New gifts in store for the jolly season\n',
                    author_id: 991267508,
                    state: 'published',
                    created_at: 1734537297,
                    updated_at: 1734537299,
                    url: 'http://help-center.test/myapp-80/en/articles/48-christmas-is-here',
                    audience_ids: [],
                    ai_chatbot_availability: true,
                    ai_copilot_availability: true,
                    ai_sales_agent_availability: true,
                    created_by_id: 5017691,
                    updated_by_id: 5017691,
                    has_unpublished_changes: false,
                    draft_updated_at: null,
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ArticleSchema)),
            },
          },
        },
        '401': UnauthorizedResponse,
        '404': ObjectNotFoundResponse,
        '422': {
          description:
            'No draft to publish, locales not specified on a multilingual workspace, or a requested locale has no pending changes',
          content: {
            'application/json': {
              examples: {
                'No draft to publish': {
                  value: { errors: [{ message: 'Article has no draft to publish', status: 422 }] },
                },
                'Locales required on a multilingual workspace': {
                  value: {
                    type: 'error.list',
                    request_id: '9b2c3d4e-5f6a-7b8c-9d0e-1f2a3b4c5d6e',
                    errors: [
                      {
                        code: 'parameter_not_found',
                        message:
                          'locales must be specified to publish a draft on a multilingual workspace',
                      },
                    ],
                  },
                },
                'Locale has no pending changes': {
                  value: {
                    type: 'error.list',
                    request_id: '0c3d4e5f-6a7b-8c9d-0e1f-2a3b4c5d6e7f',
                    errors: [
                      {
                        code: 'parameter_invalid',
                        message: 'Cannot publish a draft for locale(s) without pending changes: fr',
                      },
                    ],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(PublishArticleDraftRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/articles/:article_id/tags',
    describeRoute({
      summary: 'Add a tag to an article',
      tags: ['Articles', 'Tags'],
      operationId: 'attachTagToArticle',
      description:
        'Apply an existing tag to an article. Returns the tag that was applied.\n\nThe tag must already exist in the workspace (create tags with the Tags API),\nand the authenticating teammate must have the `manage_knowledge_base_content`\npermission.\n\nRequires the `read_write_articles_scope` or `create_update_articles` OAuth scope.\n',
      responses: {
        '200': {
          description: 'Tag applied',
          content: {
            'application/json': {
              examples: {
                'Tag applied': {
                  value: {
                    type: 'tag',
                    id: '7522907',
                    name: 'Independent',
                    applied_at: 1663597223,
                    applied_by: { type: 'admin', id: '1234' },
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(TagSchema)),
            },
          },
        },
        '401': UnauthorizedResponse,
        '403': {
          description: 'Forbidden',
          content: {
            'application/json': {
              examples: {
                Forbidden: {
                  value: {
                    type: 'error.list',
                    request_id: '6f3c2b1a-2d4e-4f6a-9b8c-1a2b3c4d5e6f',
                    errors: [
                      {
                        code: 'forbidden',
                        message: 'Not authorized to manage knowledge base content',
                      },
                    ],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '404': {
          description: 'Article, tag or teammate not found',
          content: {
            'application/json': {
              examples: {
                'Article not found': {
                  value: {
                    type: 'error.list',
                    request_id: '302049fb-b8c1-4dc8-a327-a8f6e1923484',
                    errors: [{ code: 'article_not_found', message: 'Article not found' }],
                  },
                },
                'Tag not found': {
                  value: {
                    type: 'error.list',
                    request_id: '8a3e4f88-ae65-433a-b4eb-46780ffc5402',
                    errors: [{ code: 'tag_not_found', message: 'Tag not found' }],
                  },
                },
                'Admin not found': {
                  value: {
                    type: 'error.list',
                    request_id: '7a34a204-9fae-5335-b818-1da0df3b5234',
                    errors: [{ code: 'admin_not_found', message: 'Admin not found' }],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          article_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({
            description: 'The unique identifier of the tag to apply, as given by Intercom.',
            jsonSchemaExamples: ['7522907'],
          }),
          admin_id: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Optional id of the teammate to attribute the tagging to. Defaults to the authenticating teammate. Does not affect authorization.',
              jsonSchemaExamples: ['1234'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/articles/:article_id/tags/:id',
    describeRoute({
      summary: 'Remove a tag from an article',
      tags: ['Articles', 'Tags'],
      operationId: 'detachTagFromArticle',
      description:
        'Remove a tag from an article. Returns the tag that was removed, with null\n`applied_at` and `applied_by`.\n\nThe authenticating teammate must have the `manage_knowledge_base_content`\npermission.\n\nRequires the `read_write_articles_scope` or `create_update_articles` OAuth scope.\n',
      responses: {
        '200': {
          description: 'Tag removed',
          content: {
            'application/json': {
              examples: {
                'Tag removed': {
                  value: {
                    type: 'tag',
                    id: '7522907',
                    name: 'Independent',
                    applied_at: null,
                    applied_by: null,
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(TagSchema)),
            },
          },
        },
        '401': UnauthorizedResponse,
        '403': {
          description: 'Forbidden',
          content: {
            'application/json': {
              examples: {
                Forbidden: {
                  value: {
                    type: 'error.list',
                    request_id: '6f3c2b1a-2d4e-4f6a-9b8c-1a2b3c4d5e6f',
                    errors: [
                      {
                        code: 'forbidden',
                        message: 'Not authorized to manage knowledge base content',
                      },
                    ],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '404': {
          description: 'Article or tag not found',
          content: {
            'application/json': {
              examples: {
                'Article not found': {
                  value: {
                    type: 'error.list',
                    request_id: '302049fb-b8c1-4dc8-a327-a8f6e1923484',
                    errors: [{ code: 'article_not_found', message: 'Article not found' }],
                  },
                },
                'Tag not found': {
                  value: {
                    type: 'error.list',
                    request_id: '8a3e4f88-ae65-433a-b4eb-46780ffc5402',
                    errors: [{ code: 'tag_not_found', message: 'Tag not found' }],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          article_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          id: Schema.String,
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/articles/:article_id/versions',
    describeRoute({
      summary: 'List article versions',
      tags: ['Articles'],
      operationId: 'listArticleVersions',
      description:
        "Fetch the version history of an article by making a GET request to\n`https://api.intercom.io/articles/<article_id>/versions`. Versions are\nreturned newest-first as a paginated list of metadata. Use\n`GET /articles/{article_id}/versions/{id}` to retrieve a single version\nwith its full content.\n\nA `404` has an empty response body, whether the article or its content\nisn't found.\n\nRequires the `read_articles_scope` or `create_update_articles` OAuth scope.\n",
      responses: {
        '200': {
          description: 'Versions found',
          content: {
            'application/json': {
              examples: {
                'Versions found': {
                  value: {
                    type: 'list',
                    pages: { type: 'pages', page: 1, per_page: 10, total_pages: 1 },
                    total_count: 2,
                    data: [
                      {
                        type: 'article_version',
                        id: '301',
                        article_id: '123',
                        title: 'This is the article title',
                        description: '',
                        author_id: '991267502',
                        created_by_id: '5017691',
                        created_via: 'web',
                        from_version_id: '300',
                        state: 'published',
                        created_at: 1734537292,
                      },
                      {
                        type: 'article_version',
                        id: '300',
                        article_id: '123',
                        title: 'This was the earlier title',
                        description: '',
                        author_id: '991267502',
                        created_by_id: '5017691',
                        created_via: 'api',
                        from_version_id: null,
                        state: 'draft',
                        created_at: 1734530000,
                      },
                    ],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ArticleVersionListSchema)),
            },
          },
        },
        '400': {
          description: 'No content for the requested locale',
          content: {
            'application/json': {
              examples: {
                'No content for locale': {
                  value: {
                    type: 'error.list',
                    request_id: '6f3c2b1a-2d4e-4f6a-9b8c-1a2b3c4d5e6f',
                    errors: [
                      {
                        code: 'parameter_invalid',
                        message: "No content found for locale 'fr' on article 123",
                      },
                    ],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '401': UnauthorizedResponse,
        '404': ObjectNotFoundResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          article_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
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
              .check(Schema.isInt()),
          ),
          per_page: Schema.optionalKey(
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
              .check(Schema.isInt()),
          ),
          locale: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/articles/:article_id/versions/:id',
    describeRoute({
      summary: 'Retrieve an article version',
      tags: ['Articles'],
      operationId: 'retrieveArticleVersion',
      description:
        "Fetch a single prior version of an article, including its body content,\nby making a GET request to\n`https://api.intercom.io/articles/<article_id>/versions/<id>`. Returns\nthe version's full content; the live article remains untouched.\n\nA `404` has an empty response body, whether the article, its content or\nthe version isn't found.\n\nRequires the `read_articles_scope` or `create_update_articles` OAuth scope.\n",
      responses: {
        '200': {
          description: 'Version found',
          content: {
            'application/json': {
              examples: {
                'Version found': {
                  value: {
                    type: 'article_version',
                    id: '301',
                    article_id: '123',
                    title: 'This is the article title',
                    description: '',
                    body: '<p class="no-margin">Body of this version</p>',
                    body_markdown: 'Body of this version\n',
                    author_id: '991267502',
                    created_by_id: '5017691',
                    created_via: 'web',
                    from_version_id: '300',
                    state: 'published',
                    created_at: 1734537292,
                    updated_at: 1734537292,
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ArticleVersionSchema)),
            },
          },
        },
        '400': {
          description: 'No content for the requested locale',
          content: {
            'application/json': {
              examples: {
                'No content for locale': {
                  value: {
                    type: 'error.list',
                    request_id: '6f3c2b1a-2d4e-4f6a-9b8c-1a2b3c4d5e6f',
                    errors: [
                      {
                        code: 'parameter_invalid',
                        message: "No content found for locale 'fr' on article 123",
                      },
                    ],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '401': UnauthorizedResponse,
        '404': ObjectNotFoundResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          article_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          id: Schema.String,
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ locale: Schema.optionalKey(Schema.String) })),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/articles/search',
    describeRoute({
      summary: 'Search for articles',
      tags: ['Articles'],
      operationId: 'searchArticles',
      description:
        'You can search for articles by making a GET request to `https://api.intercom.io/articles/search`.\n\nIf no articles match the search, `data` is an empty array rather than an object.\n\nRequires the `read_articles_scope` or `create_update_articles` OAuth scope.\n',
      responses: {
        '200': {
          description: 'Search successful',
          content: {
            'application/json': {
              examples: {
                'Search successful': {
                  value: {
                    type: 'list',
                    total_count: 1,
                    data: {
                      articles: [
                        {
                          id: '55',
                          type: 'article',
                          workspace_id: 'this_is_an_id92_that_should_be_at_least_4',
                          parent_ids: [],
                          folder_id: null,
                          tags: { type: 'tag.list', tags: [] },
                          exclude_from_article_suggestions: false,
                          help_center_audience: 'everyone',
                          scheduled_publish_at: null,
                          scheduled_unpublish_at: null,
                          content_id: '91',
                          title: 'Title 1',
                          description: '',
                          body: '',
                          body_markdown: '',
                          author_id: 991267521,
                          state: 'draft',
                          created_at: 1734537306,
                          updated_at: 1734537306,
                          url: null,
                          audience_ids: [],
                          ai_chatbot_availability: true,
                          ai_copilot_availability: true,
                          ai_sales_agent_availability: true,
                          created_by_id: 5017691,
                          updated_by_id: 5017691,
                          has_unpublished_changes: false,
                          draft_updated_at: null,
                        },
                      ],
                      highlights: [],
                    },
                    pages: { type: 'pages', page: 1, total_pages: 1, per_page: 10 },
                  },
                },
                'No results': {
                  value: {
                    type: 'list',
                    total_count: 0,
                    data: [],
                    pages: { type: 'pages', page: 1, total_pages: 1, per_page: 10 },
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ArticleSearchResponseSchema)),
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              examples: {
                'Phrase too long': {
                  value: {
                    type: 'error.list',
                    request_id: '1bc9b60b-0786-5071-8f02-7a1774b9e60c',
                    errors: [{ code: 'parameter_invalid', message: 'Phrase is too long' }],
                  },
                },
                'Invalid state': {
                  value: {
                    type: 'error.list',
                    request_id: '45ab1896-953a-51ff-ab2a-208ae54fd42c',
                    errors: [
                      {
                        code: 'parameter_mismatch',
                        message: 'Article state must be one of published, draft, all',
                      },
                    ],
                  },
                },
                'Invalid help center': {
                  value: {
                    type: 'error.list',
                    request_id: '4a19af49-61cb-5405-a03e-240ff7d4e685',
                    errors: [{ code: 'invalid_help_center_id', message: 'Invalid Help Center ID' }],
                  },
                },
                'Invalid pagination': {
                  value: {
                    type: 'error.list',
                    request_id: 'a88426cc-4cdd-5084-baf4-4db7b55bd4f9',
                    errors: [
                      {
                        code: 'data_invalid',
                        message: 'Pagination data must be a number greater than 0',
                      },
                    ],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': {
              examples: {
                Unauthorized: {
                  value: {
                    type: 'error.list',
                    request_id: 'c70746a8-a5b2-4772-afba-1a4b487ea75d',
                    errors: [{ code: 'unauthorized', message: 'Access Token Invalid' }],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          phrase: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 500, {
                expected: 'a string of at most 500 characters',
              }),
            ),
          ),
          state: Schema.Literals(['published', 'draft', 'all']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('published')),
          ),
          help_center_id: Schema.optionalKey(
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
              .check(Schema.isInt()),
          ),
          highlight: Schema.optionalKey(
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
          page: Schema.optionalKey(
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
              .check(Schema.isInt()),
          ),
          per_page: Schema.optionalKey(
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
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
