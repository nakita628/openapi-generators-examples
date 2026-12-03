import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  AddUpdateEnvVarInputSchema,
  EnvVarSchema,
  EnvGroupPOSTInputSchema,
  EnvGroupPATCHInputSchema,
  EnvGroupSchema,
  EnvGroupMetaSchema,
  SecretFileSchema,
  _400BadRequestResponse,
  _401UnauthorizedResponse,
  _404NotFoundResponse,
  _429RateLimitResponse,
  _500InternalServerErrorResponse,
  _503ServiceUnavailableResponse,
} from '../components'

export const envGroupsHandler = new Hono()
  .get(
    '/env-groups',
    describeRoute({
      operationId: 'list-env-groups',
      tags: ['Environment Groups'],
      summary: 'List environment groups',
      description:
        'List environment groups matching the provided filters. If no filters are provided, all environment groups are returned.\n',
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(EnvGroupMetaSchema))),
            },
          },
        },
        '400': _400BadRequestResponse,
        '401': _401UnauthorizedResponse,
        '404': _404NotFoundResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(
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
          createdBefore: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          createdAfter: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          updatedBefore: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          updatedAfter: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          ownerId: Schema.optionalKey(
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
          environmentId: Schema.optionalKey(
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
          cursor: Schema.optionalKey(Schema.String),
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
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(20)))
            .annotate({ description: 'Defaults to 20' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/env-groups',
    describeRoute({
      operationId: 'create-env-group',
      tags: ['Environment Groups'],
      summary: 'Create environment group',
      description: 'Create a new environment group.\n',
      responses: {
        '201': {
          description: 'Created',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(EnvGroupSchema)) },
          },
        },
        '400': _400BadRequestResponse,
        '401': _401UnauthorizedResponse,
        '404': _404NotFoundResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(EnvGroupPOSTInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/env-groups/:envGroupId',
    describeRoute({
      operationId: 'retrieve-env-group',
      tags: ['Environment Groups'],
      summary: 'Retrieve environment group',
      description: 'Retrieve an environment group by ID.\n',
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(EnvGroupSchema)) },
          },
        },
        '400': _400BadRequestResponse,
        '401': _401UnauthorizedResponse,
        '404': _404NotFoundResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ envGroupId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/env-groups/:envGroupId',
    describeRoute({
      operationId: 'delete-env-group',
      tags: ['Environment Groups'],
      summary: 'Delete environment group',
      description:
        'Delete the environment group with the provided ID, including all environment variables and secret files it contains.',
      responses: {
        '204': { description: 'environment group deleted' },
        '400': _400BadRequestResponse,
        '401': _401UnauthorizedResponse,
        '404': _404NotFoundResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ envGroupId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/env-groups/:envGroupId',
    describeRoute({
      operationId: 'update-env-group',
      tags: ['Environment Groups'],
      summary: 'Update environment group',
      description: 'Update the attributes of an environment group.',
      responses: {
        '200': {
          description: 'Updated',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(EnvGroupSchema)) },
          },
        },
        '400': _400BadRequestResponse,
        '401': _401UnauthorizedResponse,
        '404': _404NotFoundResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ envGroupId: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(EnvGroupPATCHInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/env-groups/:envGroupId/services/:serviceId',
    describeRoute({
      operationId: 'link-service-to-env-group',
      tags: ['Environment Groups'],
      summary: 'Link service',
      description:
        'Link a particular service to a particular environment group.\n\nThe linked service will have access to the environment variables and secret files in the group.\n',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(EnvGroupSchema)) },
          },
        },
        '400': _400BadRequestResponse,
        '401': _401UnauthorizedResponse,
        '404': _404NotFoundResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ envGroupId: Schema.String, serviceId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/env-groups/:envGroupId/services/:serviceId',
    describeRoute({
      operationId: 'unlink-service-from-env-group',
      tags: ['Environment Groups'],
      summary: 'Unlink service',
      description:
        'Unlink a particular service from a particular environment group.\n\nThe service will lose access to the environment variables and secret files in the group.\n',
      responses: {
        '204': { description: 'service unlinked from environment group' },
        '400': _400BadRequestResponse,
        '401': _401UnauthorizedResponse,
        '404': _404NotFoundResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ envGroupId: Schema.String, serviceId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/env-groups/:envGroupId/env-vars/:envVarKey',
    describeRoute({
      operationId: 'retrieve-env-group-env-var',
      tags: ['Environment Groups'],
      summary: 'Retrieve environment variable',
      description:
        'Retrieve a particular environment variable in a particular environment group.\n',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(EnvVarSchema)) },
          },
        },
        '400': _400BadRequestResponse,
        '401': _401UnauthorizedResponse,
        '404': _404NotFoundResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ envGroupId: Schema.String, envVarKey: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/env-groups/:envGroupId/env-vars/:envVarKey',
    describeRoute({
      operationId: 'update-env-group-env-var',
      tags: ['Environment Groups'],
      summary: 'Add or update environment variable',
      description:
        'Add or update a particular environment variable in a particular environment group.\n',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(EnvGroupSchema)) },
          },
        },
        '400': _400BadRequestResponse,
        '401': _401UnauthorizedResponse,
        '404': _404NotFoundResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ envGroupId: Schema.String, envVarKey: Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(AddUpdateEnvVarInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/env-groups/:envGroupId/env-vars/:envVarKey',
    describeRoute({
      operationId: 'delete-env-group-env-var',
      tags: ['Environment Groups'],
      summary: 'Remove environment variable',
      description:
        'Remove a particular environment variable from a particular environment group.\n',
      responses: {
        '204': { description: 'environment variable removed from environment group' },
        '400': _400BadRequestResponse,
        '401': _401UnauthorizedResponse,
        '404': _404NotFoundResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ envGroupId: Schema.String, envVarKey: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/env-groups/:envGroupId/secret-files/:envVarKey',
    describeRoute({
      operationId: 'retrieve-env-group-secret-file',
      tags: ['Environment Groups'],
      summary: 'Retrieve secret file',
      description: 'Retrieve a particular secret file in a particular environment group.\n',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(SecretFileSchema)) },
          },
        },
        '400': _400BadRequestResponse,
        '401': _401UnauthorizedResponse,
        '404': _404NotFoundResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ envGroupId: Schema.String, envVarKey: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/env-groups/:envGroupId/secret-files/:envVarKey',
    describeRoute({
      operationId: 'update-env-group-secret-file',
      tags: ['Environment Groups'],
      summary: 'Add or update secret file',
      description: 'Add or update a particular secret file in an particular environment group.\n',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(EnvGroupSchema)) },
          },
        },
        '400': _400BadRequestResponse,
        '401': _401UnauthorizedResponse,
        '404': _404NotFoundResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ envGroupId: Schema.String, envVarKey: Schema.String }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(Schema.Struct({ content: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/env-groups/:envGroupId/secret-files/:envVarKey',
    describeRoute({
      operationId: 'delete-env-group-secret-file',
      tags: ['Environment Groups'],
      summary: 'Remove secret file',
      description: 'Remove a particular secret file from a particular environment group.\n',
      responses: {
        '204': { description: 'secret file removed from environment group' },
        '400': _400BadRequestResponse,
        '401': _401UnauthorizedResponse,
        '404': _404NotFoundResponse,
        '429': _429RateLimitResponse,
        '500': _500InternalServerErrorResponse,
        '503': _503ServiceUnavailableResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ envGroupId: Schema.String, envVarKey: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
