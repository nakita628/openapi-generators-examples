import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  DataAttributeSchema,
  DataAttributeOptionsSchema,
  PolicySchema,
  NotFoundResponse,
  UnauthorizedResponse,
  UnauthenticatedResponse,
  RateLimitedResponse,
} from '../components'

export const dataAttributesUpdateHandler = new Hono().post(
  '/dataAttributes.update',
  describeRoute({
    tags: ['DataAttributes'],
    summary: 'Update a data attribute',
    description:
      'Update an existing data attribute. Only admins can update data attributes. Note that the dataType cannot be changed after creation.',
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
      '404': NotFoundResponse,
      '429': RateLimitedResponse,
    },
    operationId: 'dataAttributesUpdate',
  }),
  validator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        id: Schema.String.check(Schema.isUUID()).annotate({
          description: 'Unique identifier for the data attribute.',
        }),
        name: Schema.String.annotate({
          description: 'Name of the data attribute.',
          jsonSchemaExamples: ['Status'],
        }),
        description: Schema.optionalKey(
          Schema.String.annotate({ description: 'Description of the data attribute.' }),
        ),
        options: Schema.optionalKey(DataAttributeOptionsSchema),
        pinned: Schema.optionalKey(
          Schema.Boolean.annotate({
            description: 'Whether the data attribute is pinned to the top of document.',
          }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
