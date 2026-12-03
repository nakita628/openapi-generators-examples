import { Elysia } from 'elysia'
import { HTTPValidationErrorSchema, ValidationErrorSchema } from '../../components/schemas'
import { CategorizedObjectNamesModel } from './model'

export const categorizedObjectNames = new Elysia()
  .model({ HTTPValidationError: HTTPValidationErrorSchema, ValidationError: ValidationErrorSchema })
  .get('/categorized_object_names', ({ query }) => { throw new Error('Not implemented') }, {
    query: CategorizedObjectNamesModel.categorized_object_names_categorized_object_names_getQuery,
    response: {
      200: CategorizedObjectNamesModel.categorized_object_names_categorized_object_names_getResponse200,
      422: 'HTTPValidationError',
    },
    detail: {
      tags: ['App'],
      summary: 'Get known object names by object type',
      description:
        '**Access:** Any authenticated user.\n\nReturns the sub labels and attributes this install can attach,\n    grouped by object type. Unlike /sub_labels, which reflects what has already been\n    detected, this reads the config and model files, so it covers recognized face\n    names, named license plates, custom object classification categories, and the\n    detector attributes of tracked objects.',
      operationId: 'categorized_object_names_categorized_object_names_get',
      security: [{ frigateUserAuth: [] }],
    },
  })
