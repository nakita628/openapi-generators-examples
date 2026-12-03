import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
              v.partial(v.object({ data: TemplateSchema, policies: v.array(PolicySchema) })),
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
    v.object({
      id: v.pipe(
        v.string(),
        v.description(
          'Unique identifier for the template. Either the UUID or the urlId is acceptable.',
        ),
      ),
      title: v.optional(v.pipe(v.string(), v.description('The title of the template.'))),
      data: v.optional(
        v.pipe(v.object({}), v.description('The body of the template as a Prosemirror document.')),
      ),
      icon: v.optional(
        v.pipe(v.nullable(v.string()), v.description('An emoji to use as the template icon.')),
      ),
      color: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.regex(/^#[0-9A-Fa-f]{6}$/))),
          v.description('The color of the template icon in hex format.'),
        ),
      ),
      fullWidth: v.optional(
        v.pipe(v.boolean(), v.description('Whether the template should be displayed full width.')),
      ),
      collectionId: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          v.description(
            'Identifier for the collection to which the template belongs. Set to null for a workspace-wide template.',
          ),
        ),
      ),
      publish: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Set to true to publish a draft template so it becomes available to other members.',
          ),
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
