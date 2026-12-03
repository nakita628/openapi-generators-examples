import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  GenerateObjectExamplesBodySchema,
  GenerateStateExamplesBodySchema,
  GenericResponseSchema,
  HTTPValidationErrorSchema,
} from '../components'

export const classificationHandler = new Hono()
  .get(
    '/classification/:name/dataset',
    describeRoute({
      tags: ['Classification'],
      summary: 'Get classification dataset',
      description:
        '**Access:** Admin role required.\n\nGets the dataset for a specific classification model.\n    The name must exist in the classification models. Returns a success message or an error if the name is invalid.',
      operationId: 'get_classification_dataset_classification__name__dataset_get',
      responses: {
        '200': {
          description: 'Successful Response',
          content: { 'application/json': { schema: {} } },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
      },
      security: [{ frigateAdminAuth: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/classification/attributes',
    describeRoute({
      tags: ['Classification'],
      summary: 'Get custom classification attributes',
      description:
        "**Access:** Authenticated user with access to all cameras.\n\nReturns custom classification attributes for a given object type.\n    Only includes models with classification_type set to 'attribute'.\n    By default returns a flat sorted list of all attribute labels.\n    If group_by_model is true, returns attributes grouped by model name.",
      operationId: 'get_custom_attributes_classification_attributes_get',
      responses: {
        '200': {
          description: 'Successful Response',
          content: { 'application/json': { schema: {} } },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
      },
      security: [{ frigateUserAuth: [] }],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          object_type: Schema.optionalKey(Schema.String),
          group_by_model: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/classification/:name/train',
    describeRoute({
      tags: ['Classification'],
      summary: 'Get classification train images',
      description:
        '**Access:** Admin role required.\n\nGets the train images for a specific classification model.\n    The name must exist in the classification models. Returns a success message or an error if the name is invalid.',
      operationId: 'get_classification_images_classification__name__train_get',
      responses: {
        '200': {
          description: 'Successful Response',
          content: { 'application/json': { schema: {} } },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
      },
      security: [{ frigateAdminAuth: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/classification/:name/train',
    describeRoute({
      tags: ['Classification'],
      summary: 'Train a classification model',
      description:
        '**Access:** Admin role required.\n\nTrains a specific classification model.\n    The name must exist in the classification models. Returns a success message or an error if the name is invalid.',
      operationId: 'train_configured_model_classification__name__train_post',
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GenericResponseSchema)),
            },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
      },
      security: [{ frigateAdminAuth: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/classification/:name/dataset/:category/delete',
    describeRoute({
      tags: ['Classification'],
      summary: 'Delete classification dataset images',
      description:
        '**Access:** Admin role required.\n\nDeletes specific dataset images for a given classification model and category.\n    The image IDs must belong to the specified category. Returns a success message or an error if the name or category is invalid.',
      operationId:
        'delete_classification_dataset_images_classification__name__dataset__category__delete_post',
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GenericResponseSchema)),
            },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
      },
      security: [{ frigateAdminAuth: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String, category: Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(Schema.Unknown)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/classification/:name/dataset/:category/reclassify',
    describeRoute({
      tags: ['Classification'],
      summary: 'Reclassify a dataset image to a different category',
      description:
        '**Access:** Admin role required.\n\nMoves a single dataset image from one category to another.\n    The image is re-saved as PNG in the target category and removed from the source.',
      operationId:
        'reclassify_classification_image_classification__name__dataset__category__reclassify_post',
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GenericResponseSchema)),
            },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
      },
      security: [{ frigateAdminAuth: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String, category: Schema.String })),
    ),
    validator('json', Schema.toStandardSchemaV1(Schema.Unknown)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/classification/:name/dataset/:old_category/rename',
    describeRoute({
      tags: ['Classification'],
      summary: 'Rename a classification category',
      description:
        '**Access:** Admin role required.\n\nRenames a classification category for a given classification model.\n    The old category must exist and the new name must be valid. Returns a success message or an error if the name is invalid.',
      operationId:
        'rename_classification_category_classification__name__dataset__old_category__rename_put',
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GenericResponseSchema)),
            },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
      },
      security: [{ frigateAdminAuth: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ name: Schema.String, old_category: Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(Schema.Unknown)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/classification/:name/dataset/categorize',
    describeRoute({
      tags: ['Classification'],
      summary: 'Categorize a classification image',
      description:
        '**Access:** Admin role required.\n\nCategorizes a specific classification image for a given classification model and category.\n    The image must exist in the specified category. Returns a success message or an error if the name or category is invalid.',
      operationId: 'categorize_classification_image_classification__name__dataset_categorize_post',
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GenericResponseSchema)),
            },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
      },
      security: [{ frigateAdminAuth: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(Schema.Unknown)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/classification/:name/dataset/:category/create',
    describeRoute({
      tags: ['Classification'],
      summary: 'Create an empty classification category folder',
      description:
        "**Access:** Admin role required.\n\nCreates an empty folder for a classification category.\n    This is used to create folders for categories that don't have images yet.\n    Returns a success message or an error if the name is invalid.",
      operationId:
        'create_classification_category_classification__name__dataset__category__create_post',
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GenericResponseSchema)),
            },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
      },
      security: [{ frigateAdminAuth: [] }],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String, category: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/classification/:name/train/delete',
    describeRoute({
      tags: ['Classification'],
      summary: 'Delete classification train images',
      description:
        '**Access:** Admin role required.\n\nDeletes specific train images for a given classification model.\n    The image IDs must belong to the specified train folder. Returns a success message or an error if the name is invalid.',
      operationId: 'delete_classification_train_images_classification__name__train_delete_post',
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GenericResponseSchema)),
            },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
      },
      security: [{ frigateAdminAuth: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(Schema.Unknown)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/classification/generate_examples/state',
    describeRoute({
      tags: ['Classification'],
      summary: 'Generate state classification examples',
      description:
        '**Access:** Admin role required.\n\nGenerate examples for state classification.',
      operationId: 'generate_state_examples_classification_generate_examples_state_post',
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GenericResponseSchema)),
            },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
      },
      security: [{ frigateAdminAuth: [] }],
    }),
    validator('json', Schema.toStandardSchemaV1(GenerateStateExamplesBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/classification/generate_examples/object',
    describeRoute({
      tags: ['Classification'],
      summary: 'Generate object classification examples',
      description:
        '**Access:** Admin role required.\n\nGenerate examples for object classification.',
      operationId: 'generate_object_examples_classification_generate_examples_object_post',
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GenericResponseSchema)),
            },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
      },
      security: [{ frigateAdminAuth: [] }],
    }),
    validator('json', Schema.toStandardSchemaV1(GenerateObjectExamplesBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/classification/:name',
    describeRoute({
      tags: ['Classification'],
      summary: 'Delete a classification model',
      description:
        '**Access:** Admin role required.\n\nDeletes a specific classification model and all its associated data.\n    Works even if the model is not in the config (e.g., partially created during wizard).\n    Returns a success message.',
      operationId: 'delete_classification_model_classification__name__delete',
      responses: {
        '200': {
          description: 'Successful Response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GenericResponseSchema)),
            },
          },
        },
        '422': {
          description: 'Validation Error',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HTTPValidationErrorSchema)),
            },
          },
        },
      },
      security: [{ frigateAdminAuth: [] }],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
