import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import {
  FeaturesPaginatedSchema,
  FeatureCreateInputSchema,
  FeatureSchema,
  FeatureUpdateInputSchema,
  UnauthorizedResponse,
  ForbiddenResponse,
  BadRequestResponse,
  UnprocessableEntityResponse,
  NotFoundResponse,
} from '../components'

export const featuresHandler = new Hono()
  .get(
    '/features',
    describeRoute({
      tags: ['features'],
      summary: 'List all features',
      description:
        'This endpoint retrieves all existing features that represent entitlement components of your application.',
      operationId: 'findAllFeatures',
      responses: {
        '200': {
          description: 'List of features',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(FeaturesPaginatedSchema)),
            },
          },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt())
              .annotate({ jsonSchemaExamples: [1] }),
          ),
          per_page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt())
              .annotate({ jsonSchemaExamples: [20] }),
          ),
          search_term: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['seats'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/features',
    describeRoute({
      tags: ['features'],
      summary: 'Create a feature',
      description:
        'This endpoint creates a new feature representing an entitlement component of your application.',
      operationId: 'createFeature',
      responses: {
        '200': {
          description: 'Feature created',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(FeatureSchema)) },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '422': UnprocessableEntityResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(FeatureCreateInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/features/:code',
    describeRoute({
      tags: ['features'],
      summary: 'Retrieve a feature',
      description:
        'This endpoint retrieves an existing feature that represents an entitlement component of your application. The feature is identified by its unique code.',
      operationId: 'findFeature',
      responses: {
        '200': {
          description: 'Feature',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(FeatureSchema)) },
          },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ code: Schema.String.annotate({ jsonSchemaExamples: ['seats'] }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/features/:code',
    describeRoute({
      tags: ['features'],
      summary: 'Update a feature',
      description:
        'This endpoint updates an existing feature representing an entitlement component of your application. Only the fields present in the payload are updated. Privileges are matched by their code, an unknown code adds a new privilege and a known one updates its name and adds the select options of the payload to the existing ones. The value type of an existing privilege cannot be changed. Privileges left out of the payload are kept, use the delete privilege endpoint to remove one.',
      operationId: 'updateFeature',
      responses: {
        '200': {
          description: 'Feature updated',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(FeatureSchema)) },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '422': UnprocessableEntityResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ code: Schema.String.annotate({ jsonSchemaExamples: ['seats'] }) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(FeatureUpdateInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/features/:code',
    describeRoute({
      tags: ['features'],
      summary: 'Delete a feature',
      description:
        'This endpoint deletes an existing feature representing an entitlement component of your application. Deleting a feature will remove it from all plans and subscriptions.',
      operationId: 'destroyFeature',
      responses: {
        '200': {
          description: 'Feature deleted',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(FeatureSchema)) },
          },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ code: Schema.String.annotate({ jsonSchemaExamples: ['seats'] }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/features/:code/privileges/:privilege_code',
    describeRoute({
      tags: ['features'],
      summary: 'Delete a privilege',
      description:
        'This endpoint deletes a privilege from a feature. Deleting a privilege removes it from all plans and subscriptions.',
      operationId: 'deleteFeaturePrivilege',
      responses: {
        '200': {
          description: 'The feature without the deleted privilege.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(FeatureSchema)) },
          },
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          code: Schema.String.annotate({ jsonSchemaExamples: ['seats'] }),
          privilege_code: Schema.String.annotate({ jsonSchemaExamples: ['max_admins'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
