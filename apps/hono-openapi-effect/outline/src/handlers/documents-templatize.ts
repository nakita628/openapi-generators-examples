import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  PolicySchema,
  TemplateSchema,
  ValidationResponse,
  UnauthorizedResponse,
  UnauthenticatedResponse,
  RateLimitedResponse,
} from '../components'

export const documentsTemplatizeHandler = new Hono().post(
  '/documents.templatize',
  describeRoute({
    tags: ['Documents'],
    summary: 'Create a template from a document',
    description:
      'This method allows you to create a new template using an existing document as the basis',
    responses: {
      '200': {
        description: 'OK',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  data: Schema.optionalKey(TemplateSchema),
                  policies: Schema.optionalKey(Schema.Array(PolicySchema)),
                }),
              ),
            ),
          },
        },
      },
      '400': ValidationResponse,
      '401': UnauthenticatedResponse,
      '403': UnauthorizedResponse,
      '429': RateLimitedResponse,
    },
    operationId: 'documentsTemplatize',
  }),
  validator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        id: Schema.String.check(Schema.isUUID()),
        collectionId: Schema.optionalKey(
          Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
            description: 'Identifier for the collection where the template should be created',
          }),
        ),
        publish: Schema.Boolean.annotate({
          description: 'Whether the new template should be published',
        }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
