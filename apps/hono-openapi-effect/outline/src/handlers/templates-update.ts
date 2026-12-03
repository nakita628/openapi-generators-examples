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

export const templatesUpdateHandler = new Hono().post(
  '/templates.update',
  describeRoute({
    tags: ['Templates'],
    summary: 'Update a template',
    description: 'Update an existing template by its unique identifier.',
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
    operationId: 'templatesUpdate',
  }),
  validator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        id: Schema.String.annotate({
          description:
            'Unique identifier for the template. Either the UUID or the urlId is acceptable.',
        }),
        title: Schema.optionalKey(
          Schema.String.annotate({ description: 'The title of the template.' }),
        ),
        data: Schema.optionalKey(
          Schema.Struct({}).annotate({
            description: 'The body of the template as a Prosemirror document.',
          }),
        ),
        icon: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description: 'An emoji to use as the template icon.',
          }),
        ),
        color: Schema.optionalKey(
          Schema.NullOr(Schema.String.check(Schema.isPattern(/^#[0-9A-Fa-f]{6}$/))).annotate({
            description: 'The color of the template icon in hex format.',
          }),
        ),
        fullWidth: Schema.optionalKey(
          Schema.Boolean.annotate({
            description: 'Whether the template should be displayed full width.',
          }),
        ),
        collectionId: Schema.optionalKey(
          Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
            description:
              'Identifier for the collection to which the template belongs. Set to null for a workspace-wide template.',
          }),
        ),
        publish: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              'Set to true to publish a draft template so it becomes available to other members.',
          }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
