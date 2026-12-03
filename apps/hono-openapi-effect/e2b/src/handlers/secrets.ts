import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  ErrorSchema,
  SecretSchema,
  NewSecretSchema,
  SecretUpdateSchema,
  _400Response,
  _401Response,
  _403Response,
  _404Response,
  _409Response,
  _429Response,
  _500Response,
  _502Response,
  _504Response,
} from '../components'

export const secretsHandler = new Hono()
  .get(
    '/secrets',
    describeRoute({
      summary: 'List project secrets',
      description: "List the project's secrets. No response carries a secret value.",
      tags: ['secrets'],
      security: [
        { ApiKeyAuth: [] },
        { AuthProviderBearerAuth: [], AuthProviderTeamAuth: [] },
        { AdminApiKeyAuth: [], AdminTeamAuth: [] },
        { AdminJWTAuth: [], AdminTeamAuth: [] },
      ],
      responses: {
        '200': {
          description: "Successfully listed the project's secrets",
          headers: { 'X-Next-Token': { $ref: '#/components/headers/XNextToken' } },
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(SecretSchema))),
            },
          },
        },
        '400': _400Response,
        '401': _401Response,
        '403': _403Response,
        '404': _404Response,
        '409': _409Response,
        '429': _429Response,
        '500': _500Response,
        '502': _502Response,
        '504': _504Response,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          nextToken: Schema.optionalKey(Schema.String),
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
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/secrets',
    describeRoute({
      summary: 'Create a secret',
      description:
        'Create a secret by storing a runtime marker as its first version. The response carries metadata only. The value is not part of the Idempotency-Key comparison: reusing a key with a different value replays the first result.',
      tags: ['secrets'],
      security: [
        { ApiKeyAuth: [] },
        { AuthProviderBearerAuth: [], AuthProviderTeamAuth: [] },
        { AdminApiKeyAuth: [], AdminTeamAuth: [] },
        { AdminJWTAuth: [], AdminTeamAuth: [] },
      ],
      responses: {
        '201': {
          description: 'Successfully created the secret',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(SecretSchema)) },
          },
        },
        '400': {
          description: 'Invalid request or value too large',
          headers: { 'Should-Retry': { $ref: '#/components/headers/ShouldRetry' } },
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '401': _401Response,
        '403': {
          description: 'Forbidden, blocked team, or secrets unavailable',
          headers: { 'Should-Retry': { $ref: '#/components/headers/ShouldRetry' } },
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '404': {
          description: 'Backend secret not found; creation may have partially committed',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '409': {
          description:
            'Secret name conflict or project live-secret limit reached. A quota response has error_code secret_limit_reached and, when reported by the backend, the effective cap in message. With an Idempotency-Key, also returned when the key conflicts with a different request (error_code idempotency_request_mismatch), or the matching original request has no recorded response yet and is within its expected response window (error_code idempotency_in_progress); this request was not executed again.',
          headers: { 'Should-Retry': { $ref: '#/components/headers/ShouldRetry' } },
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              examples: {
                secretLimitReached: {
                  value: {
                    code: 409,
                    message: 'Project has reached its limit of 50 live secrets',
                    error_code: 'secret_limit_reached',
                  },
                },
              },
            },
          },
        },
        '413': {
          description: 'Request body exceeds the size limit',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '422': {
          description:
            'The matching original request has no recorded response and its expected response deadline has passed or is unknown (error_code idempotency_outcome_unknown); this request was not executed again',
          headers: { 'Should-Retry': { $ref: '#/components/headers/ShouldRetry' } },
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '429': _429Response,
        '500': {
          description: 'Server error',
          headers: { 'Should-Retry': { $ref: '#/components/headers/ShouldRetry' } },
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '502': {
          description: 'Backend error',
          headers: { 'Should-Retry': { $ref: '#/components/headers/ShouldRetry' } },
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '503': {
          description:
            'With an Idempotency-Key, the request result is unavailable because the idempotency record could not be reserved or read, or idempotency is misconfigured; this request was not executed. Should-Retry true means a retry with the same Idempotency-Key may succeed; false means configuration must be corrected.',
          headers: { 'Should-Retry': { $ref: '#/components/headers/ShouldRetry' } },
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
        '504': {
          description: 'Deadline exceeded',
          headers: { 'Should-Retry': { $ref: '#/components/headers/ShouldRetry' } },
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'idempotency-key': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[a-z0-9-]+$/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(NewSecretSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/secrets/:secretID',
    describeRoute({
      summary: 'Get a secret',
      description: "Get one secret's metadata, selected by identifier or name.",
      tags: ['secrets'],
      security: [
        { ApiKeyAuth: [] },
        { AuthProviderBearerAuth: [], AuthProviderTeamAuth: [] },
        { AdminApiKeyAuth: [], AdminTeamAuth: [] },
        { AdminJWTAuth: [], AdminTeamAuth: [] },
      ],
      responses: {
        '200': {
          description: 'Successfully retrieved the secret',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(SecretSchema)) },
          },
        },
        '400': _400Response,
        '401': _401Response,
        '403': _403Response,
        '404': _404Response,
        '409': _409Response,
        '429': _429Response,
        '500': _500Response,
        '502': _502Response,
        '504': _504Response,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          secretID: Schema.String.annotate({
            description:
              'Identifier of the secret (sec_ prefixed), or its canonical lower-case name\n',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/secrets/:secretID',
    describeRoute({
      summary: 'Update a secret',
      description:
        "Replace the secret's stored marker by appending a new version. The response carries metadata only.",
      tags: ['secrets'],
      security: [
        { ApiKeyAuth: [] },
        { AuthProviderBearerAuth: [], AuthProviderTeamAuth: [] },
        { AdminApiKeyAuth: [], AdminTeamAuth: [] },
        { AdminJWTAuth: [], AdminTeamAuth: [] },
      ],
      responses: {
        '200': {
          description: 'Successfully updated the secret',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(SecretSchema)) },
          },
        },
        '400': _400Response,
        '401': _401Response,
        '403': _403Response,
        '404': _404Response,
        '409': _409Response,
        '429': _429Response,
        '500': _500Response,
        '502': _502Response,
        '504': _504Response,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          secretID: Schema.String.annotate({
            description:
              'Identifier of the secret (sec_ prefixed), or its canonical lower-case name\n',
          }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(SecretUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/secrets/:secretID',
    describeRoute({
      summary: 'Delete a secret',
      description: 'Revoke the secret and schedule its versions for cleanup.',
      tags: ['secrets'],
      security: [
        { ApiKeyAuth: [] },
        { AuthProviderBearerAuth: [], AuthProviderTeamAuth: [] },
        { AdminApiKeyAuth: [], AdminTeamAuth: [] },
        { AdminJWTAuth: [], AdminTeamAuth: [] },
      ],
      responses: {
        '204': { description: 'Successfully deleted the secret' },
        '400': _400Response,
        '401': _401Response,
        '403': _403Response,
        '404': _404Response,
        '409': _409Response,
        '429': _429Response,
        '500': _500Response,
        '502': _502Response,
        '504': _504Response,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          secretID: Schema.String.annotate({
            description:
              'Identifier of the secret (sec_ prefixed), or its canonical lower-case name\n',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
