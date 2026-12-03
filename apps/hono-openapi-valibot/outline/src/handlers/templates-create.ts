import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  PolicySchema,
  TemplateSchema,
  ValidationResponse,
  UnauthorizedResponse,
  UnauthenticatedResponse,
  RateLimitedResponse,
} from '../components'

export const templatesCreateHandler = new Hono().post(
  '/templates.create',
  describeRoute({
    tags: ['Templates'],
    summary: 'Create a template',
    description:
      'Create a new template that can be used as a starting point for new documents. Templates can optionally be scoped to a specific collection.',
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
      '429': RateLimitedResponse,
    },
    operationId: 'templatesCreate',
  }),
  validator(
    'json',
    v.object({
      id: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Optionally provide a specific UUID for the template.'),
        ),
      ),
      title: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(255)),
          v.description('The title of the template. Required when publishing.'),
        ),
      ),
      data: v.optional(
        v.pipe(
          v.object({}),
          v.description(
            'The body of the template as a Prosemirror document. Required when publishing.',
          ),
        ),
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
      collectionId: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Identifier for the collection to which the template belongs.'),
        ),
      ),
      publish: v.pipe(
        v.optional(v.boolean(), true),
        v.description(
          'Whether the template is available to other members. Set to false to create a draft that is only visible to its creator.',
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
