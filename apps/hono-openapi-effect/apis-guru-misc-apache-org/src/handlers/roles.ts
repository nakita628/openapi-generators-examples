import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  RoleSchema,
  RoleCollectionSchema,
  BadRequestResponse,
  NotFoundResponse,
  PermissionDeniedResponse,
  UnauthenticatedResponse,
} from '../components'

export const rolesHandler = new Hono()
  .get(
    '/roles',
    describeRoute({
      description: 'Get a list of roles.\n\n*New in version 2.1.0*\n',
      operationId: 'get_roles',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RoleCollectionSchema)),
            },
          },
          description: 'Success.',
        },
        '401': UnauthenticatedResponse,
        '403': PermissionDeniedResponse,
      },
      summary: 'List roles',
      tags: ['Role'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          offset: Schema.optionalKey(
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
              .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          order_by: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/roles',
    describeRoute({
      description: 'Create a new role.\n\n*New in version 2.1.0*\n',
      operationId: 'post_role',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(RoleSchema)) },
          },
          description: 'Success.',
        },
        '400': BadRequestResponse,
        '401': UnauthenticatedResponse,
        '403': PermissionDeniedResponse,
      },
      summary: 'Create a role',
      tags: ['Role'],
    }),
    validator('json', Schema.toStandardSchemaV1(RoleSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/roles/:role_name',
    describeRoute({
      description: 'Get a role.\n\n*New in version 2.1.0*\n',
      operationId: 'get_role',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(RoleSchema)) },
          },
          description: 'Success.',
        },
        '401': UnauthenticatedResponse,
        '403': PermissionDeniedResponse,
        '404': NotFoundResponse,
      },
      summary: 'Get a role',
      tags: ['Role'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ role_name: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/roles/:role_name',
    describeRoute({
      description: 'Delete a role.\n\n*New in version 2.1.0*\n',
      operationId: 'delete_role',
      responses: {
        '204': { description: 'Success.' },
        '400': BadRequestResponse,
        '401': UnauthenticatedResponse,
        '403': PermissionDeniedResponse,
        '404': NotFoundResponse,
      },
      summary: 'Delete a role',
      tags: ['Role'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ role_name: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/roles/:role_name',
    describeRoute({
      description: 'Update a role.\n\n*New in version 2.1.0*\n',
      operationId: 'patch_role',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(RoleSchema)) },
          },
          description: 'Success.',
        },
        '400': BadRequestResponse,
        '401': UnauthenticatedResponse,
        '403': PermissionDeniedResponse,
        '404': NotFoundResponse,
      },
      summary: 'Update a role',
      tags: ['Role'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ role_name: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          update_mask: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(RoleSchema)),
    (c) => { throw new Error('Not implemented') },
  )
