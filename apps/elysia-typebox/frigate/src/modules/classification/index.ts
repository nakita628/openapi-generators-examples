import { Elysia } from 'elysia'
import {
  GenerateObjectExamplesBodySchema,
  GenerateStateExamplesBodySchema,
  GenericResponseSchema,
  HTTPValidationErrorSchema,
  ValidationErrorSchema,
} from '../../components/schemas'
import { ClassificationModel } from './model'

export const classification = new Elysia()
  .model({
    GenerateObjectExamplesBody: GenerateObjectExamplesBodySchema,
    GenerateStateExamplesBody: GenerateStateExamplesBodySchema,
    GenericResponse: GenericResponseSchema,
    HTTPValidationError: HTTPValidationErrorSchema,
    ValidationError: ValidationErrorSchema,
  })
  .get('/classification/:name/dataset', ({ params }) => { throw new Error('Not implemented') }, {
    params: ClassificationModel.get_classification_dataset_classification__name__dataset_getParams,
    response: {
      200: ClassificationModel.get_classification_dataset_classification__name__dataset_getResponse200,
      422: 'HTTPValidationError',
    },
    detail: {
      tags: ['Classification'],
      summary: 'Get classification dataset',
      description:
        '**Access:** Admin role required.\n\nGets the dataset for a specific classification model.\n    The name must exist in the classification models. Returns a success message or an error if the name is invalid.',
      operationId: 'get_classification_dataset_classification__name__dataset_get',
      security: [{ frigateAdminAuth: [] }],
    },
  })
  .get('/classification/attributes', ({ query }) => { throw new Error('Not implemented') }, {
    query: ClassificationModel.get_custom_attributes_classification_attributes_getQuery,
    response: {
      200: ClassificationModel.get_custom_attributes_classification_attributes_getResponse200,
      422: 'HTTPValidationError',
    },
    detail: {
      tags: ['Classification'],
      summary: 'Get custom classification attributes',
      description:
        "**Access:** Authenticated user with access to all cameras.\n\nReturns custom classification attributes for a given object type.\n    Only includes models with classification_type set to 'attribute'.\n    By default returns a flat sorted list of all attribute labels.\n    If group_by_model is true, returns attributes grouped by model name.",
      operationId: 'get_custom_attributes_classification_attributes_get',
      security: [{ frigateUserAuth: [] }],
    },
  })
  .get('/classification/:name/train', ({ params }) => { throw new Error('Not implemented') }, {
    params: ClassificationModel.get_classification_images_classification__name__train_getParams,
    response: {
      200: ClassificationModel.get_classification_images_classification__name__train_getResponse200,
      422: 'HTTPValidationError',
    },
    detail: {
      tags: ['Classification'],
      summary: 'Get classification train images',
      description:
        '**Access:** Admin role required.\n\nGets the train images for a specific classification model.\n    The name must exist in the classification models. Returns a success message or an error if the name is invalid.',
      operationId: 'get_classification_images_classification__name__train_get',
      security: [{ frigateAdminAuth: [] }],
    },
  })
  .post('/classification/:name/train', ({ params }) => { throw new Error('Not implemented') }, {
    params: ClassificationModel.train_configured_model_classification__name__train_postParams,
    response: { 200: 'GenericResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Classification'],
      summary: 'Train a classification model',
      description:
        '**Access:** Admin role required.\n\nTrains a specific classification model.\n    The name must exist in the classification models. Returns a success message or an error if the name is invalid.',
      operationId: 'train_configured_model_classification__name__train_post',
      security: [{ frigateAdminAuth: [] }],
    },
  })
  .post('/classification/:name/dataset/:old_category/delete', ({ params, body }) => { throw new Error('Not implemented') }, {
    params:
      ClassificationModel.delete_classification_dataset_images_classification__name__dataset__category__delete_postParams,
    body: ClassificationModel.delete_classification_dataset_images_classification__name__dataset__category__delete_postBody,
    response: { 200: 'GenericResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Classification'],
      summary: 'Delete classification dataset images',
      description:
        '**Access:** Admin role required.\n\nDeletes specific dataset images for a given classification model and category.\n    The image IDs must belong to the specified category. Returns a success message or an error if the name or category is invalid.',
      operationId:
        'delete_classification_dataset_images_classification__name__dataset__category__delete_post',
      security: [{ frigateAdminAuth: [] }],
    },
  })
  .post('/classification/:name/dataset/:old_category/reclassify', ({ params, body }) => { throw new Error('Not implemented') }, {
    params:
      ClassificationModel.reclassify_classification_image_classification__name__dataset__category__reclassify_postParams,
    body: ClassificationModel.reclassify_classification_image_classification__name__dataset__category__reclassify_postBody,
    response: { 200: 'GenericResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Classification'],
      summary: 'Reclassify a dataset image to a different category',
      description:
        '**Access:** Admin role required.\n\nMoves a single dataset image from one category to another.\n    The image is re-saved as PNG in the target category and removed from the source.',
      operationId:
        'reclassify_classification_image_classification__name__dataset__category__reclassify_post',
      security: [{ frigateAdminAuth: [] }],
    },
  })
  .put('/classification/:name/dataset/:old_category/rename', ({ params, body }) => { throw new Error('Not implemented') }, {
    params:
      ClassificationModel.rename_classification_category_classification__name__dataset__old_category__rename_putParams,
    body: ClassificationModel.rename_classification_category_classification__name__dataset__old_category__rename_putBody,
    response: { 200: 'GenericResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Classification'],
      summary: 'Rename a classification category',
      description:
        '**Access:** Admin role required.\n\nRenames a classification category for a given classification model.\n    The old category must exist and the new name must be valid. Returns a success message or an error if the name is invalid.',
      operationId:
        'rename_classification_category_classification__name__dataset__old_category__rename_put',
      security: [{ frigateAdminAuth: [] }],
    },
  })
  .post('/classification/:name/dataset/categorize', ({ params, body }) => { throw new Error('Not implemented') }, {
    params:
      ClassificationModel.categorize_classification_image_classification__name__dataset_categorize_postParams,
    body: ClassificationModel.categorize_classification_image_classification__name__dataset_categorize_postBody,
    response: { 200: 'GenericResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Classification'],
      summary: 'Categorize a classification image',
      description:
        '**Access:** Admin role required.\n\nCategorizes a specific classification image for a given classification model and category.\n    The image must exist in the specified category. Returns a success message or an error if the name or category is invalid.',
      operationId: 'categorize_classification_image_classification__name__dataset_categorize_post',
      security: [{ frigateAdminAuth: [] }],
    },
  })
  .post('/classification/:name/dataset/:old_category/create', ({ params }) => { throw new Error('Not implemented') }, {
    params:
      ClassificationModel.create_classification_category_classification__name__dataset__category__create_postParams,
    response: { 200: 'GenericResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Classification'],
      summary: 'Create an empty classification category folder',
      description:
        "**Access:** Admin role required.\n\nCreates an empty folder for a classification category.\n    This is used to create folders for categories that don't have images yet.\n    Returns a success message or an error if the name is invalid.",
      operationId:
        'create_classification_category_classification__name__dataset__category__create_post',
      security: [{ frigateAdminAuth: [] }],
    },
  })
  .post('/classification/:name/train/delete', ({ params, body }) => { throw new Error('Not implemented') }, {
    params:
      ClassificationModel.delete_classification_train_images_classification__name__train_delete_postParams,
    body: ClassificationModel.delete_classification_train_images_classification__name__train_delete_postBody,
    response: { 200: 'GenericResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Classification'],
      summary: 'Delete classification train images',
      description:
        '**Access:** Admin role required.\n\nDeletes specific train images for a given classification model.\n    The image IDs must belong to the specified train folder. Returns a success message or an error if the name is invalid.',
      operationId: 'delete_classification_train_images_classification__name__train_delete_post',
      security: [{ frigateAdminAuth: [] }],
    },
  })
  .post('/classification/generate_examples/state', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'GenerateStateExamplesBody',
    response: { 200: 'GenericResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Classification'],
      summary: 'Generate state classification examples',
      description:
        '**Access:** Admin role required.\n\nGenerate examples for state classification.',
      operationId: 'generate_state_examples_classification_generate_examples_state_post',
      security: [{ frigateAdminAuth: [] }],
    },
  })
  .post('/classification/generate_examples/object', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'GenerateObjectExamplesBody',
    response: { 200: 'GenericResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Classification'],
      summary: 'Generate object classification examples',
      description:
        '**Access:** Admin role required.\n\nGenerate examples for object classification.',
      operationId: 'generate_object_examples_classification_generate_examples_object_post',
      security: [{ frigateAdminAuth: [] }],
    },
  })
  .delete('/classification/:name', ({ params }) => { throw new Error('Not implemented') }, {
    params: ClassificationModel.delete_classification_model_classification__name__deleteParams,
    response: { 200: 'GenericResponse', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Classification'],
      summary: 'Delete a classification model',
      description:
        '**Access:** Admin role required.\n\nDeletes a specific classification model and all its associated data.\n    Works even if the model is not in the config (e.g., partially created during wizard).\n    Returns a success message.',
      operationId: 'delete_classification_model_classification__name__delete',
      security: [{ frigateAdminAuth: [] }],
    },
  })
