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

export const templatesDuplicateHandler = new Hono().post(
  '/templates.duplicate',
  describeRoute({
    tags: ['Templates'],
    summary: 'Duplicate a template',
    description:
      'Create a copy of an existing template. Optionally override the title and target collection.',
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
    operationId: 'templatesDuplicate',
  }),
  validator(
    'json',
    type({
      id: type('string').describe(
        'Unique identifier for the template to duplicate. Either the UUID or the urlId is acceptable.',
      ),
      'title?': type('string').describe('Override the title of the duplicated template.'),
      'collectionId?': type('string.uuid | null').describe(
        "Identifier for the collection to place the duplicated template in. If not provided, uses the original template's collection.",
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
