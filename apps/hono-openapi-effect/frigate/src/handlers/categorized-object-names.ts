import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import { HTTPValidationErrorSchema } from '../components'

export const categorizedObjectNamesHandler = new Hono().get(
  '/categorized_object_names',
  describeRoute({
    tags: ['App'],
    summary: 'Get known object names by object type',
    description:
      '**Access:** Any authenticated user.\n\nReturns the sub labels and attributes this install can attach,\n    grouped by object type. Unlike /sub_labels, which reflects what has already been\n    detected, this reads the config and model files, so it covers recognized face\n    names, named license plates, custom object classification categories, and the\n    detector attributes of tracked objects.',
    operationId: 'categorized_object_names_categorized_object_names_get',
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
        object_type: Schema.optionalKey(
          Schema.Union([
            Schema.String,
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Null),
            ),
          ]),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
