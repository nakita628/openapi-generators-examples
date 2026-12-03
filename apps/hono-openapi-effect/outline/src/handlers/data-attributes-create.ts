import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema } from 'effect'
import {
  DataAttributeSchema,
  DataAttributeDataTypeSchema,
  DataAttributeOptionsSchema,
  PolicySchema,
  UnauthorizedResponse,
  UnauthenticatedResponse,
  RateLimitedResponse,
} from '../components'

export const dataAttributesCreateHandler = new Hono().post(
  '/dataAttributes.create',
  describeRoute({
    tags: ['DataAttributes'],
    summary: 'Create a data attribute',
    description: 'Create a new data attribute. Only admins can create data attributes.',
    responses: {
      '200': {
        description: 'OK',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  data: Schema.optionalKey(DataAttributeSchema),
                  policies: Schema.optionalKey(Schema.Array(PolicySchema)),
                }),
              ),
            ),
          },
        },
      },
      '401': UnauthenticatedResponse,
      '403': UnauthorizedResponse,
      '429': RateLimitedResponse,
    },
    operationId: 'dataAttributesCreate',
  }),
  validator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        name: Schema.String.annotate({
          description: 'Name of the data attribute.',
          jsonSchemaExamples: ['Status'],
        }),
        description: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Description of the data attribute.',
            jsonSchemaExamples: ['The current status of the document.'],
          }),
        ),
        dataType: DataAttributeDataTypeSchema,
        options: Schema.optionalKey(DataAttributeOptionsSchema),
        pinned: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
          description: 'Whether the data attribute is pinned to the top of document.',
        }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
