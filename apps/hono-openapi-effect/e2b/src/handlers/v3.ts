import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  TemplateRequestResponseV3Schema,
  TemplateBuildRequestV3Schema,
  ErrorSchema,
} from '../components'

export const v3Handler = new Hono().post(
  '/v3/templates',
  describeRoute({
    summary: 'Create template (v3)',
    description: 'Create a new template.',
    tags: ['templates'],
    security: [
      { ApiKeyAuth: [] },
      { AuthProviderBearerAuth: [], AuthProviderTeamAuth: [] },
      { AdminApiKeyAuth: [], AdminTeamAuth: [] },
      { AdminJWTAuth: [], AdminTeamAuth: [] },
    ],
    responses: {
      '202': {
        description: 'The build was requested successfully',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(TemplateRequestResponseV3Schema)),
          },
        },
      },
      '400': {
        description: 'Bad request',
        headers: { 'Should-Retry': { required: false, schema: { type: 'boolean' } } },
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
        },
      },
      '401': {
        description: 'Authentication error',
        headers: { 'Should-Retry': { required: false, schema: { type: 'boolean' } } },
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
        },
      },
      '403': {
        description: 'Forbidden',
        headers: { 'Should-Retry': { required: false, schema: { type: 'boolean' } } },
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
        },
      },
      '409': {
        description: 'Conflict',
        headers: { 'Should-Retry': { required: false, schema: { type: 'boolean' } } },
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
        },
      },
      '422': {
        description: 'Unprocessable request',
        headers: { 'Should-Retry': { required: false, schema: { type: 'boolean' } } },
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
        },
      },
      '429': {
        description: 'Too many requests',
        headers: {
          'Should-Retry': { required: false, schema: { type: 'boolean' } },
          'Retry-After': {
            description: 'When present, the number of seconds to wait before retrying the request.',
            required: false,
            schema: { type: 'integer', minimum: 0 },
            example: 30,
          },
        },
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
        },
      },
      '500': {
        description: 'Server error',
        headers: { 'Should-Retry': { required: false, schema: { type: 'boolean' } } },
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
        },
      },
      '503': {
        description: 'Service unavailable',
        headers: { 'Should-Retry': { required: false, schema: { type: 'boolean' } } },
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
  validator('json', Schema.toStandardSchemaV1(TemplateBuildRequestV3Schema)),
  (c) => { throw new Error('Not implemented') },
)
