import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
        content: { 'application/json': { schema: resolver(TemplateRequestResponseV3Schema) } },
      },
      '400': {
        description: 'Bad request',
        headers: { 'Should-Retry': { required: false, schema: { type: 'boolean' } } },
        content: { 'application/json': { schema: resolver(ErrorSchema) } },
      },
      '401': {
        description: 'Authentication error',
        headers: { 'Should-Retry': { required: false, schema: { type: 'boolean' } } },
        content: { 'application/json': { schema: resolver(ErrorSchema) } },
      },
      '403': {
        description: 'Forbidden',
        headers: { 'Should-Retry': { required: false, schema: { type: 'boolean' } } },
        content: { 'application/json': { schema: resolver(ErrorSchema) } },
      },
      '409': {
        description: 'Conflict',
        headers: { 'Should-Retry': { required: false, schema: { type: 'boolean' } } },
        content: { 'application/json': { schema: resolver(ErrorSchema) } },
      },
      '422': {
        description: 'Unprocessable request',
        headers: { 'Should-Retry': { required: false, schema: { type: 'boolean' } } },
        content: { 'application/json': { schema: resolver(ErrorSchema) } },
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
        content: { 'application/json': { schema: resolver(ErrorSchema) } },
      },
      '500': {
        description: 'Server error',
        headers: { 'Should-Retry': { required: false, schema: { type: 'boolean' } } },
        content: { 'application/json': { schema: resolver(ErrorSchema) } },
      },
      '503': {
        description: 'Service unavailable',
        headers: { 'Should-Retry': { required: false, schema: { type: 'boolean' } } },
        content: { 'application/json': { schema: resolver(ErrorSchema) } },
      },
    },
  }),
  validator(
    'header',
    type({
      'idempotency-key?': type('string')
        .and(/^[a-z0-9-]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
    }),
  ),
  validator('json', TemplateBuildRequestV3Schema),
  (c) => { throw new Error('Not implemented') },
)
