import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  PolicySchema,
  TemplateSchema,
  NotFoundResponse,
  ValidationResponse,
  UnauthorizedResponse,
  UnauthenticatedResponse,
  RateLimitedResponse,
} from '../components'

export const templatesDuplicateHandler = new Hono().post(
  '/templates.duplicate',
  describeRoute({
    tags: ['Templates'],
    summary: 'Duplicate a template',
    description:
      'Create a copy of an existing template. Optionally override the title and target collection.',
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
      '404': NotFoundResponse,
      '429': RateLimitedResponse,
    },
    operationId: 'templatesDuplicate',
  }),
  validator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        id: Schema.String.annotate({
          description:
            'Unique identifier for the template to duplicate. Either the UUID or the urlId is acceptable.',
        }),
        title: Schema.optionalKey(
          Schema.String.annotate({ description: 'Override the title of the duplicated template.' }),
        ),
        collectionId: Schema.optionalKey(
          Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
            description:
              "Identifier for the collection to place the duplicated template in. If not provided, uses the original template's collection.",
          }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
