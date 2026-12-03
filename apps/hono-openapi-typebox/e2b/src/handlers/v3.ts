import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  TemplateRequestResponseV3Schema,
  TemplateBuildRequestV3Schema,
  ErrorSchema,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
            schema: resolver(toStandardSchemaV1(TemplateRequestResponseV3Schema)),
          },
        },
      },
      '400': {
        description: 'Bad request',
        headers: { 'Should-Retry': { required: false, schema: { type: 'boolean' } } },
        content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
      },
      '401': {
        description: 'Authentication error',
        headers: { 'Should-Retry': { required: false, schema: { type: 'boolean' } } },
        content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
      },
      '403': {
        description: 'Forbidden',
        headers: { 'Should-Retry': { required: false, schema: { type: 'boolean' } } },
        content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
      },
      '409': {
        description: 'Conflict',
        headers: { 'Should-Retry': { required: false, schema: { type: 'boolean' } } },
        content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
      },
      '422': {
        description: 'Unprocessable request',
        headers: { 'Should-Retry': { required: false, schema: { type: 'boolean' } } },
        content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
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
        content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
      },
      '500': {
        description: 'Server error',
        headers: { 'Should-Retry': { required: false, schema: { type: 'boolean' } } },
        content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
      },
      '503': {
        description: 'Service unavailable',
        headers: { 'Should-Retry': { required: false, schema: { type: 'boolean' } } },
        content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
      },
    },
  }),
  validator(
    'header',
    toStandardSchemaV1(
      Type.Object({
        'idempotency-key': Type.Optional(
          Type.String({ pattern: '^[a-z0-9-]+$', minLength: 1, maxLength: 255 }),
        ),
      }),
    ),
  ),
  validator('json', toStandardSchemaV1(TemplateBuildRequestV3Schema)),
  (c) => { throw new Error('Not implemented') },
)
