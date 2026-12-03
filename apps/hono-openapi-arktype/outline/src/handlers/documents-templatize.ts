import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  PolicySchema,
  TemplateSchema,
  ValidationResponse,
  UnauthorizedResponse,
  UnauthenticatedResponse,
  RateLimitedResponse,
} from '../components'

export const documentsTemplatizeHandler = new Hono().post(
  '/documents.templatize',
  describeRoute({
    tags: ['Documents'],
    summary: 'Create a template from a document',
    description:
      'This method allows you to create a new template using an existing document as the basis',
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
      '429': RateLimitedResponse,
    },
    operationId: 'documentsTemplatize',
  }),
  validator(
    'json',
    type({
      id: 'string.uuid',
      'collectionId?': type('string.uuid | null').describe(
        'Identifier for the collection where the template should be created',
      ),
      publish: type('boolean').describe('Whether the new template should be published'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
