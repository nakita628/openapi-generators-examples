import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  ActiveWidgetSchema,
  ActiveWidgetListSchema,
  AddOrUpdateDocumentRequestSchema,
  AnalyticsCollectionSchema,
  AnalyticsTokenSchema,
  ContinuousProjectSchema,
  ContinuousProjectCacheSchema,
  ContinuousProjectDocumentSchema,
  ContinuousProjectDocumentListSchema,
  ContinuousProjectDocumentProgressBodySchema,
  ContinuousProjectDocumentStringsBodySchema,
  ContinuousProjectInvoicesSchema,
  ContinuousProjectProgressSchema,
  ContinuousProjectUpdateContentSchema,
  ContinuousProjectsListSchema,
  ErrorSchema,
  GetQuotesForDocumentsBodySchema,
  GetQuotesForLanguagesBodySchema,
  InstantTranslationRequestSchema,
  InstantTranslationResultSchema,
  OperationStatusSchema,
  ProgressSchema,
  ProjectListSchema,
  StringListSchema,
  SubscriptionSchema,
} from '../components'

export const continuousProjectsHandler = new Hono()
  .get(
    '/continuous_projects',
    describeRoute({
      description:
        'View a list of continuous projects under your account. Continuous projects are those that are constantly updated, such as a CI/CD project, software project, website translation and such.',
      operationId: 'getContinuousProjects',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ContinuousProjectsListSchema)),
            },
          },
          description: 'Newly created continuous project',
        },
      },
      summary: 'View continuous projects',
      tags: ['ContinuousProject'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          type: Schema.NullOr(Schema.Literal('active')).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('active')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/continuous_projects',
    describeRoute({
      description:
        'Create a new continuous project for your software, website, CI/CD translation needs.',
      operationId: 'createContinuousProject',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ContinuousProjectSchema)),
            },
          },
          description: 'Newly created continuous project',
        },
      },
      summary: 'Create a continuous project',
      tags: ['ContinuousProject'],
    }),
    validator('json', Schema.toStandardSchemaV1(ContinuousProjectSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/continuous_projects/:id',
    describeRoute({
      description: 'View the details of a continuous project.',
      operationId: 'getContinuousProject',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ContinuousProjectSchema)),
            },
          },
          description: 'ContinuousProject model',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'ProjectNotFound',
        },
      },
      summary: 'View a continuous project',
      tags: ['ContinuousProject'],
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
  .post(
    '/continuous_projects/:id',
    describeRoute({
      description: 'Update the details and settings of continuous project.',
      operationId: 'updateContinuousProject',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ContinuousProjectSchema)),
            },
          },
          description: 'Update continuous project operation status',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'ProjectNotFound',
        },
      },
      summary: 'Update a continuous project',
      tags: ['ContinuousProject'],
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
    validator('json', Schema.toStandardSchemaV1(ContinuousProjectUpdateContentSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/continuous_projects/:id',
    describeRoute({
      description:
        'Delete an existing continuous project. Your project will be cancelled, and you will still be charged for the amount of translations we have done for you so far.',
      operationId: 'deleteContinuousProject',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(OperationStatusSchema)),
            },
          },
          description: 'Continuous project deleted successfully',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'ProjectNotFound',
        },
      },
      summary: 'Delete a continuous project',
      tags: ['ContinuousProject'],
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
    '/continuous_projects/:id/analytics-token',
    describeRoute({
      description: 'Get JWT token to be used in analytics dashboards',
      operationId: 'getAnalyticsToken',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AnalyticsTokenSchema)),
            },
          },
          description: 'JWT token result',
        },
      },
      summary: 'Get JWT token to be used in analytics dashboards',
      tags: ['ContinuousProject'],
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
  .post(
    '/continuous_projects/:id/collect-analytics',
    describeRoute({
      description: 'Save/collect analytics data from Active widget',
      operationId: 'collectAnalytics',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(OperationStatusSchema)),
            },
          },
          description: 'Analytics data collection result',
        },
      },
      summary: 'Save/collect analytics data from Active widget',
      tags: ['ContinuousProject'],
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
    validator('json', Schema.toStandardSchemaV1(AnalyticsCollectionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/continuous_projects/:id/complete',
    describeRoute({
      description: 'Complete continuous project',
      operationId: 'complete',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(OperationStatusSchema)),
            },
          },
          description: 'Operation status',
        },
      },
      summary: 'Complete continuous project',
      tags: ['ContinuousProject'],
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
  .post(
    '/continuous_projects/:id/documents/quote',
    describeRoute({
      description: 'Get a new quote for provided documents in continuous project',
      operationId: 'getQuoteForDocuments',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ProjectListSchema)) },
          },
          description: 'Newly created project',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'FileTooLarge FileTooSmall FileWasAlreadyUploaded',
        },
        '405': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description:
            'UnsupportedDocumentFormat UnsupportedStyleGuideFormat UnsupportedGlossaryFormat',
        },
        '406': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'UnsupportedLanguage TooManyGlossaries ProjectAlreadyHasGlossary',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'ProjectInsertFailed',
        },
      },
      summary: 'Get quote for documents',
      tags: ['ContinuousProject'],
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
    validator('json', Schema.toStandardSchemaV1(GetQuotesForDocumentsBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/continuous_projects/:id/documents/:documentId/complete',
    describeRoute({
      description:
        'Complete a continuous project document. Per your project settings, a continuous project document can be target language-specific or project-wide for all target languages of the project.',
      operationId: 'completeContinuousDocument',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(OperationStatusSchema)),
            },
          },
          description: 'Operation status',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'ProjectNotFound FileNotFound DocumentNotFound',
        },
      },
      summary: 'Complete a continuous project document',
      tags: ['ContinuousProject'],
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
          documentId: Schema.BigIntFromString.check(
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
  .post(
    '/continuous_projects/:id/documents/:documentId/quote',
    describeRoute({
      description:
        'Get a new quote for provided document in continuous project. Per your project settings, a continuous project document can be target language-specific or project-wide for all target languages of the project.',
      operationId: 'getQuoteForDocument',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ProjectListSchema)) },
          },
          description: 'Newly created project',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'FileTooLarge FileTooSmall FileWasAlreadyUploaded',
        },
        '405': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description:
            'UnsupportedDocumentFormat UnsupportedStyleGuideFormat UnsupportedGlossaryFormat',
        },
        '406': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'UnsupportedLanguage TooManyGlossaries ProjectAlreadyHasGlossary',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'ProjectInsertFailed',
        },
      },
      summary: 'Get a quote for a continuous project document',
      tags: ['ContinuousProject'],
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
          documentId: Schema.BigIntFromString.check(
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
  .post(
    '/continuous_projects/:id/languages/quote',
    describeRoute({
      description: 'Get a new quote for provided target languages in continuous project',
      operationId: 'getQuoteForLanguages',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ProjectListSchema)) },
          },
          description: 'Newly created project',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'FileTooLarge FileTooSmall FileWasAlreadyUploaded',
        },
        '405': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description:
            'UnsupportedDocumentFormat UnsupportedStyleGuideFormat UnsupportedGlossaryFormat',
        },
        '406': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'UnsupportedLanguage TooManyGlossaries ProjectAlreadyHasGlossary',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'ProjectInsertFailed',
        },
      },
      summary: 'Get quote for languages',
      tags: ['ContinuousProject'],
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
    validator('json', Schema.toStandardSchemaV1(GetQuotesForLanguagesBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/continuous_projects/:id/languages/:targetLanguage/complete',
    describeRoute({
      description: 'Complete continuous project language',
      operationId: 'completeLanguage',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(OperationStatusSchema)),
            },
          },
          description: 'Operation status',
        },
      },
      summary: 'Complete continuous project language',
      tags: ['ContinuousProject'],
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
          targetLanguage: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/continuous_projects/:id/languages/:targetLanguage/quote',
    describeRoute({
      description: 'Get a new quote for provided target language in continuous project',
      operationId: 'getQuoteForLanguage',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ProjectListSchema)) },
          },
          description: 'Newly created project(s)',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'FileTooLarge FileTooSmall FileWasAlreadyUploaded',
        },
        '405': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description:
            'UnsupportedDocumentFormat UnsupportedStyleGuideFormat UnsupportedGlossaryFormat',
        },
        '406': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'UnsupportedLanguage TooManyGlossaries ProjectAlreadyHasGlossary',
        },
        '500': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'ProjectInsertFailed',
        },
      },
      summary: 'Get quote for language',
      tags: ['ContinuousProject'],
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
          targetLanguage: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/continuous_projects/:id/subscription',
    describeRoute({
      description: 'Get subscription for continuous project',
      operationId: 'getSubscription',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(SubscriptionSchema)) },
          },
          description: 'Get continuous project subscription',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'MissingParameter',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'ProjectNotFound',
        },
      },
      summary: 'Get subscription for continuous project',
      tags: ['ContinuousProject'],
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
    '/continuous_projects/:id/subscription',
    describeRoute({
      description: 'Update subscription for continuous project',
      operationId: 'updateSubscription',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(SubscriptionSchema)) },
          },
          description: 'Updated continuous project subscription',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'MissingParameter',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'ProjectNotFound',
        },
      },
      summary: 'Update subscription for continuous project',
      tags: ['ContinuousProject'],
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
    validator('json', Schema.toStandardSchemaV1(SubscriptionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/continuous_projects/:id/subscription',
    describeRoute({
      description: 'Create subscription for continuous project',
      operationId: 'createSubscription',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(SubscriptionSchema)) },
          },
          description: 'Newly created continuous project subscription',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'MissingParameter',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'ProjectNotFound',
        },
      },
      summary: 'Create subscription for continuous project',
      tags: ['ContinuousProject'],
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
    validator('json', Schema.toStandardSchemaV1(SubscriptionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/continuous_projects/:id/subscription',
    describeRoute({
      description: 'Delete subscription for continuous project',
      operationId: 'deleteSubscription',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(SubscriptionSchema)) },
          },
          description: 'Delete continuous project subscription',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'MissingParameter',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'ProjectNotFound',
        },
      },
      summary: 'Delete subscription for continuous project',
      tags: ['ContinuousProject'],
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
    '/continuous_projects/:id/subscription/payment',
    describeRoute({
      description: 'Update subscription payment method for continuous project',
      operationId: 'updateSubscriptionPaymentMethod',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(SubscriptionSchema)) },
          },
          description: 'Updated continuous project subscription',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'MissingParameter',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'ProjectNotFound',
        },
      },
      summary: 'Update subscription payment method for continuous project',
      tags: ['ContinuousProject'],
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
    validator('json', Schema.toStandardSchemaV1(SubscriptionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/continuous_projects/:id/translate/:targetLanguage',
    describeRoute({
      description:
        'Instantly translate your content with your existing TM and MT resources. This is the primary endpoint to translate your files and content on the fly, especially in CI/CD environments. This is a complex endpoint that is configured in your Active or Continuous Project dashboards. For instance, you can configure whether to use your TM, or translate missing strings via MT and then post-edit those new translations. There are various scenarios you can establish via a set of configurations.',
      operationId: 'translate',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InstantTranslationResultSchema)),
            },
          },
          description:
            'Instant translation result. It may return a list of translated strings, or a list of translated files.',
        },
      },
      summary: 'Instantly translate your content',
      tags: ['ContinuousProject'],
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
          targetLanguage: Schema.String,
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(InstantTranslationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/continuous_projects/:projectId/documents',
    describeRoute({
      description: 'View the documents under this continuous project',
      operationId: 'getContinuousProjectDocuments',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ContinuousProjectDocumentListSchema)),
            },
          },
          description: 'A list of continuous project document models',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'ProjectNotFound',
        },
      },
      summary: 'View continuous documents',
      tags: ['ContinuousProject'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ filterByLanguage: Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/continuous_projects/:projectId/documents',
    describeRoute({
      description:
        'Add a new document to your continuous project. If the name already exists, it will update the existing document. In most scenarios, this operation will also trigger auto-translation of your document, via MT and/or TM.',
      operationId: 'addDocument',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ContinuousProjectDocumentSchema)),
            },
          },
          description: 'The newly added continuous project document object.',
        },
      },
      summary: 'Add a new document to your continuous project',
      tags: ['ContinuousProject'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(AddOrUpdateDocumentRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/continuous_projects/:projectId/documents/progress',
    describeRoute({
      description: 'Get continuous project document progress for multiple IDs',
      operationId: 'postContinuousProjectDocumentProgress',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ProgressSchema)) },
          },
          description: 'Progress information',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'ProjectNotFound',
        },
      },
      summary: 'Get continuous project document progress for multiple IDs',
      tags: ['ContinuousProject'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ContinuousProjectDocumentProgressBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/continuous_projects/:projectId/documents/strings',
    describeRoute({
      operationId: 'postContinuousProjectFileStrings',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(StringListSchema)) },
          },
          description: 'Response for strings and their translations',
        },
      },
      summary: 'Get a list of strings and its translations in the project.',
      tags: ['Strings'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ContinuousProjectDocumentStringsBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/continuous_projects/:projectId/documents/:documentId',
    describeRoute({
      description: 'View the details of a source document in continuous translation project.',
      operationId: 'getContinuousProjectDocument',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ContinuousProjectDocumentSchema)),
            },
          },
          description: 'Progress information',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'ProjectNotFound',
        },
      },
      summary: 'View a continuous document',
      tags: ['ContinuousProject'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          documentId: Schema.BigIntFromString.check(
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
  .post(
    '/continuous_projects/:projectId/documents/:documentId',
    describeRoute({
      description:
        'Update source document in your continuous project. In most scenarios, this operation will also trigger auto-translation of your document, via MT and/or TM.',
      operationId: 'updateDocument',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ContinuousProjectDocumentSchema)),
            },
          },
          description: 'The updated continuous project document object.',
        },
      },
      summary: 'Update the document',
      tags: ['ContinuousProject'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          documentId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(AddOrUpdateDocumentRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/continuous_projects/:projectId/documents/:documentId/progress',
    describeRoute({
      description:
        'Monitor the translation progress of a document in a continuous project in real-time.',
      operationId: 'getContinuousProjectDocumentProgress',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ProgressSchema)) },
          },
          description: 'Progress information',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'ProjectNotFound',
        },
      },
      summary: 'Monitor progress of a continuous document',
      tags: ['ContinuousProject'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          documentId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ filterByLanguage: Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/continuous_projects/:projectId/documents/:documentId/strings',
    describeRoute({
      description:
        'View the strings from a document and their translations in your continuous translation project, for all target languages. If you need the translated version of your source document/file, then you need to use package and download endpoints.',
      operationId: 'getContinuousProjectFileStrings',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(StringListSchema)) },
          },
          description: 'Response for strings and their translations',
        },
      },
      summary: 'View strings their translations in a continuous document',
      tags: ['Strings'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          documentId: Schema.BigIntFromString.check(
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
    '/continuous_projects/:projectId/invoices',
    describeRoute({
      description: "Get real-time access to a continuous project's invoices.",
      operationId: 'getContinuousProjectInvoices',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ContinuousProjectInvoicesSchema)),
            },
          },
          description: 'Invoices List',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'ProjectNotFound',
        },
      },
      summary: 'Invoices of a continuous project',
      tags: ['ContinuousProject'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.BigIntFromString.check(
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
    '/continuous_projects/:projectId/progress',
    describeRoute({
      description:
        'Monitor the translation progress of an ongoing continuous project in real-time.',
      operationId: 'getContinuousProjectProgress',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ContinuousProjectProgressSchema)),
            },
          },
          description: 'Progress information',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'ProjectNotFound',
        },
      },
      summary: 'Monitor progress and status of a continous project',
      tags: ['ContinuousProject'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ filterByLanguage: Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/continuous_projects/:projectId/strings',
    describeRoute({
      description:
        'View the strings and their translations in your continuous translation project, for all target languages. If you need the translated version of your source document/file, then you need to use package and download endpoints.',
      operationId: 'getContinuousProjectStrings',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(StringListSchema)) },
          },
          description: 'Response for strings and their translations',
        },
      },
      summary: 'View strings and translations in continuous project',
      tags: ['Strings'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.BigIntFromString.check(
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
    '/continuous_projects/:projectId/strings/cached',
    describeRoute({
      description:
        'MotaWord caches your account intensively (and in a smart way) in real-time translation environments. This endpoint will return the currently cached strings and translations in your continuous translation project.',
      operationId: 'getTranslationCache',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ContinuousProjectCacheSchema)),
            },
          },
          description: 'Response for strings and their translations',
        },
      },
      summary: 'View cached strings translations in continuous project',
      tags: ['Strings'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          flatten: Schema.optionalKey(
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
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/continuous_projects/:projectId/strings/cached',
    describeRoute({
      description: 'Clear/delete continuous project translation cache.',
      operationId: 'clearTranslationCache',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(OperationStatusSchema)),
            },
          },
          description: 'Operation response',
        },
      },
      summary: 'Clear translation cache',
      tags: ['Strings'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          locale: Schema.optionalKey(Schema.String),
          file_id: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/continuous_projects/:projectId/strings/recache-tms',
    describeRoute({
      description: 'Recache translations for the continuous project.',
      operationId: 'recacheTranslations',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(OperationStatusSchema)),
            },
          },
          description: 'Operation response',
        },
      },
      summary: 'Recache translations',
      tags: ['Strings'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          locale: Schema.optionalKey(Schema.String),
          file_id: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/continuous_projects/:projectId/widgets',
    describeRoute({
      description:
        'View a list of widgets in your Active project to be used in your website. Most website-specific configuration is provided via widgets.',
      operationId: 'getActiveWidgets',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ActiveWidgetListSchema)),
            },
          },
          description: 'List of widgets',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'ProjectNotFound',
        },
      },
      summary: 'View Active widgets',
      tags: ['ContinuousProject'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.BigIntFromString.check(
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
  .post(
    '/continuous_projects/:projectId/widgets',
    describeRoute({
      description:
        'Create a new widget for your Active project to be used in your website. Most website-specific configuration is provided via widgets. This does not create a new Active project, just a separate widget.',
      operationId: 'createActiveWidget',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ActiveWidgetSchema)) },
          },
          description: 'Updated widget details',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'ProjectNotFound | ActiveWidgetNotFound | UnauthorizedUser',
        },
      },
      summary: 'Create a new Active widget',
      tags: ['ContinuousProject'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ActiveWidgetSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/continuous_projects/:projectId/widgets/:widgetId',
    describeRoute({
      description:
        'View the details of an Active widget to be used in your website. Most website-specific configuration is provided via widgets.',
      operationId: 'getActiveWidget',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ActiveWidgetSchema)) },
          },
          description: 'Active widget details',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'ProjectNotFound | ActiveWidgetNotFound',
        },
      },
      summary: 'View an Active widget',
      tags: ['ContinuousProject'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          widgetId: Schema.BigIntFromString.check(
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
  .post(
    '/continuous_projects/:projectId/widgets/:widgetId',
    describeRoute({
      description: 'Update Active widget settings.',
      operationId: 'updateActiveWidget',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ActiveWidgetSchema)) },
          },
          description: 'Updated widget details',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'ProjectNotFound | ActiveWidgetNotFound | UnauthorizedUser',
        },
      },
      summary: 'Update Active widget settings.',
      tags: ['ContinuousProject'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          widgetId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ActiveWidgetSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/continuous_projects/:projectId/widgets/:widgetId',
    describeRoute({
      description: 'Delete a single widget for this Active project',
      operationId: 'deleteActiveWidget',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(OperationStatusSchema)),
            },
          },
          description: 'Delete operation result',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'ProjectNotFound | ActiveWidgetNotFound | UnauthorizedUser',
        },
      },
      summary: 'Delete a single widget for this Active project',
      tags: ['ContinuousProject'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          widgetId: Schema.BigIntFromString.check(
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
  .post(
    '/continuous_projects/:projectId/widgets/:widgetId/reset-token',
    describeRoute({
      description:
        'Reset the public token used with your Active widget. This token is used when communicating from your environment to MotaWord systems for translation, analytics and meta.',
      operationId: 'resetActiveWidgetToken',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ActiveWidgetSchema)) },
          },
          description: 'Updated widget details',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'ProjectNotFound | ActiveWidgetNotFound | UnauthorizedUser',
        },
      },
      summary: 'Reset Active widget token',
      tags: ['ContinuousProject'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          widgetId: Schema.BigIntFromString.check(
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
