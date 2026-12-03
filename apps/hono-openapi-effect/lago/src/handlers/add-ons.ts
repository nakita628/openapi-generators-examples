import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import {
  AddOnsPaginatedSchema,
  AddOnCreateInputSchema,
  AddOnSchema,
  AddOnUpdateInputSchema,
  UnauthorizedResponse,
  ForbiddenResponse,
  BadRequestResponse,
  UnprocessableEntityResponse,
  NotFoundResponse,
} from '../components'

export const addOnsHandler = new Hono()
  .get(
    '/add_ons',
    describeRoute({
      tags: ['add_ons'],
      summary: 'List all add-ons',
      description: 'This endpoint is used to list all existing add-ons.',
      operationId: 'findAllAddOns',
      responses: {
        '200': {
          description: 'Add-ons',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AddOnsPaginatedSchema)),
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/add_ons',
    describeRoute({
      tags: ['add_ons'],
      summary: 'Create an add-on',
      description:
        'This endpoint is used to create an add-on that can be then attached to a one-off invoice.',
      operationId: 'createAddOn',
      responses: {
        '200': {
          description: 'Add-on created',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(AddOnSchema)) },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '422': UnprocessableEntityResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(AddOnCreateInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/add_ons/:code',
    describeRoute({
      tags: ['add_ons'],
      summary: 'Retrieve an add-on',
      description: 'This endpoint is used to retrieve a specific add-on.',
      operationId: 'findAddOn',
      responses: {
        '200': {
          description: 'Add-on',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(AddOnSchema)) },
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
        Schema.Struct({ code: Schema.String.annotate({ jsonSchemaExamples: ['setup_fee'] }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/add_ons/:code',
    describeRoute({
      tags: ['add_ons'],
      summary: 'Update an add-on',
      description: 'This endpoint is used to update an existing add-on.',
      operationId: 'updateAddOn',
      responses: {
        '200': {
          description: 'Add-on updated',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(AddOnSchema)) },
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
        Schema.Struct({ code: Schema.String.annotate({ jsonSchemaExamples: ['setup_fee'] }) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(AddOnUpdateInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/add_ons/:code',
    describeRoute({
      tags: ['add_ons'],
      summary: 'Delete an add-on',
      description:
        'This endpoint is used to delete an existing add-on. The fixed charges that use this add-on are deleted too.',
      operationId: 'destroyAddOn',
      responses: {
        '200': {
          description: 'Add-on deleted',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(AddOnSchema)) },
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
        Schema.Struct({ code: Schema.String.annotate({ jsonSchemaExamples: ['setup_fee'] }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
