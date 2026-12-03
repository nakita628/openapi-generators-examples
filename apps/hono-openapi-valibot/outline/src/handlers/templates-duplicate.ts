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
    operationId: 'templatesDuplicate',
  }),
  validator(
    'json',
    v.object({
      id: v.pipe(
        v.string(),
        v.description(
          'Unique identifier for the template to duplicate. Either the UUID or the urlId is acceptable.',
        ),
      ),
      title: v.optional(
        v.pipe(v.string(), v.description('Override the title of the duplicated template.')),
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
            "Identifier for the collection to place the duplicated template in. If not provided, uses the original template's collection.",
          ),
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
