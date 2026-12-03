import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import {
  ComponentSchema,
  PaginatedComponentListSchema,
  PaginatedComponentVersionListSchema,
  EnvironmentSchema,
  PaginatedEnvironmentListSchema,
  _404EntityNotFoundResponse,
  _500InternalServerErrorResponse,
  _400UnexpectedRequestBodyResponse,
} from '../components'

export const deployHandler = new Hono()
  .get(
    '/deploy/environments',
    describeRoute({
      operationId: 'listEnvironments',
      summary: 'List Environments',
      description:
        '**CircleCI Server:** This endpoint is not available on CircleCI Server.\n\nAllows listing environments for a given organization ID.',
      tags: ['Deploy'],
      responses: {
        '200': {
          description: 'Paginated environments list',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PaginatedEnvironmentListSchema)),
            },
          },
        },
        '400': _400UnexpectedRequestBodyResponse,
        '404': _404EntityNotFoundResponse,
        '500': _500InternalServerErrorResponse,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'org-id': Schema.String.check(Schema.isUUID()),
          'page-size': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'page-token': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/deploy/environments/:environment_id',
    describeRoute({
      operationId: 'getEnvironment',
      summary: 'Get Environment',
      description:
        '**CircleCI Server:** This endpoint is not available on CircleCI Server.\n\nAllows getting an environment for a given environment ID.',
      tags: ['Deploy'],
      responses: {
        '200': {
          description: 'Environment',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(EnvironmentSchema)) },
          },
        },
        '400': _400UnexpectedRequestBodyResponse,
        '404': _404EntityNotFoundResponse,
        '500': _500InternalServerErrorResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ environment_id: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/deploy/components',
    describeRoute({
      operationId: 'listComponents',
      summary: 'List Components',
      description:
        '**CircleCI Server:** This endpoint is not available on CircleCI Server.\n\nAllows for listing of components for a given organization ID.',
      tags: ['Deploy'],
      responses: {
        '200': {
          description: 'Paginated components list',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PaginatedComponentListSchema)),
            },
          },
        },
        '400': _400UnexpectedRequestBodyResponse,
        '404': _404EntityNotFoundResponse,
        '500': _500InternalServerErrorResponse,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'org-id': Schema.String.check(Schema.isUUID()),
          'project-id': Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          'page-size': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          'page-token': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/deploy/components/:component_id',
    describeRoute({
      operationId: 'getComponent',
      summary: 'Get Component',
      description:
        '**CircleCI Server:** This endpoint is not available on CircleCI Server.\n\nGet the details of a component by ID.',
      tags: ['Deploy'],
      responses: {
        '200': {
          description: 'Successful response.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ComponentSchema)) },
          },
        },
        '400': _400UnexpectedRequestBodyResponse,
        '404': _404EntityNotFoundResponse,
        '500': _500InternalServerErrorResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ component_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/deploy/components/:component_id/versions',
    describeRoute({
      operationId: 'listComponentVersions',
      summary: 'List Component Versions',
      description:
        '**CircleCI Server:** This endpoint is not available on CircleCI Server.\n\nList the versions for a component.',
      tags: ['Deploy'],
      responses: {
        '200': {
          description: 'Paginated component versions list',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PaginatedComponentVersionListSchema)),
            },
          },
        },
        '400': _400UnexpectedRequestBodyResponse,
        '404': _404EntityNotFoundResponse,
        '500': _500InternalServerErrorResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ component_id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'environment-id': Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
