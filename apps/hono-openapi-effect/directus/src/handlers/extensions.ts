import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { ExtensionsSchema, NotFoundErrorResponse, UnauthorizedErrorResponse } from '../components'

export const extensionsHandler = new Hono()
  .get(
    '/extensions',
    describeRoute({
      summary: 'List Extensions',
      description: 'List the installed extensions and their configuration in the project.',
      operationId: 'listExtensions',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(Schema.Array(ExtensionsSchema)) }),
                ),
              ),
            },
          },
          description: 'Successful request',
        },
        '401': UnauthorizedErrorResponse,
      },
      tags: ['Extensions'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/extensions/:name',
    describeRoute({
      summary: 'Update an Extension',
      description: 'Update an existing extension.',
      operationId: 'updateExtensions',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(ExtensionsSchema) }),
                ),
              ),
            },
          },
          description: 'Successful request',
        },
        '401': UnauthorizedErrorResponse,
        '404': NotFoundErrorResponse,
      },
      tags: ['Extensions'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          meta: Schema.optionalKey(
            Schema.Struct({
              enabled: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Whether or not the extension is enabled.',
                  jsonSchemaExamples: [true],
                }),
              ),
            }).annotate({
              description:
                'Directus metadata for the extension. Where the configuration for the extension in the current project is stored.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/extensions/:bundle/:name',
    describeRoute({
      summary: 'Update an Extension',
      description: 'Update an existing extension.',
      operationId: 'updateExtensionBundle',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ data: Schema.optionalKey(ExtensionsSchema) }),
                ),
              ),
            },
          },
          description: 'Successful request',
        },
        '401': UnauthorizedErrorResponse,
        '404': NotFoundErrorResponse,
      },
      tags: ['Extensions'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ bundle: Schema.String, name: Schema.String })),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          meta: Schema.optionalKey(
            Schema.Struct({
              enabled: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Whether or not the extension is enabled.',
                  jsonSchemaExamples: [true],
                }),
              ),
            }).annotate({
              description:
                'Directus metadata for the extension. Where the configuration for the extension in the current project is stored.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
