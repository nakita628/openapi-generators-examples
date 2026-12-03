import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  PolicySchema,
  TemplateSchema,
  NotFoundResponse,
  ValidationResponse,
  UnauthorizedResponse,
  UnauthenticatedResponse,
  RateLimitedResponse,
} from '../components'

export const templatesUpdateHandler = new Hono().post(
  '/templates.update',
  describeRoute({
    tags: ['Templates'],
    summary: 'Update a template',
    description: 'Update an existing template by its unique identifier.',
    responses: {
      '200': {
        description: 'OK',
        content: {
          'application/json': {
            schema: resolver(
              type({ 'data?': TemplateSchema, 'policies?': type(PolicySchema).array() }),
            ),
          },
        },
      },
      '400': ValidationResponse,
      '401': UnauthenticatedResponse,
      '403': UnauthorizedResponse,
      '404': NotFoundResponse,
      '429': RateLimitedResponse,
    },
    operationId: 'templatesUpdate',
  }),
  validator(
    'json',
    type({
      id: type('string').describe(
        'Unique identifier for the template. Either the UUID or the urlId is acceptable.',
      ),
      'title?': type('string').describe('The title of the template.'),
      'data?': type({}).describe('The body of the template as a Prosemirror document.'),
      'icon?': type('string | null').describe('An emoji to use as the template icon.'),
      'color?': type(type('string').and(/^#[0-9A-Fa-f]{6}$/))
        .or('null')
        .describe('The color of the template icon in hex format.'),
      'fullWidth?': type('boolean').describe(
        'Whether the template should be displayed full width.',
      ),
      'collectionId?': type('string.uuid | null').describe(
        'Identifier for the collection to which the template belongs. Set to null for a workspace-wide template.',
      ),
      'publish?': type('boolean').describe(
        'Set to true to publish a draft template so it becomes available to other members.',
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
