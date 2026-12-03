import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  HTTPValidationErrorSchema,
  OrgClassificationSchema,
  PersonIncludeSchema,
  PersonListSchema,
} from '../components'

export const peopleHandler = new Hono().get(
  '/people',
  describeRoute({
    description:
      'Get list of people matching selected criteria.\n\nMust provide either **jurisdiction**, **name**, or one or more **id** parameters.',
    operationId: 'people_search_people_get',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(PersonListSchema) } },
        description: 'Successful Response',
      },
      '422': {
        content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
        description: 'Validation Error',
      },
    },
    summary: 'People Search',
    tags: ['people'],
  }),
  validator(
    'query',
    v.object({
      jurisdiction: v.optional(
        v.pipe(v.string(), v.description('Filter by jurisdiction name or id.')),
      ),
      name: v.optional(
        v.pipe(v.string(), v.description('Filter by name, case-insensitive match.')),
      ),
      id: v.pipe(
        v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          [],
        ),
        v.description('Filter by id, can be specified multiple times for multiple people.'),
      ),
      org_classification: v.optional(
        v.pipe(OrgClassificationSchema, v.description('Filter by current role.')),
      ),
      district: v.optional(v.pipe(v.string(), v.description('Filter by district name.'))),
      include: v.pipe(
        v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(PersonIncludeSchema),
          ),
          [],
        ),
        v.description('Additional information to include in response.'),
      ),
      page: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          '1',
        ),
        v.metadata({ default: 1 }),
      ),
      per_page: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          '10',
        ),
        v.metadata({ default: 10 }),
      ),
      apikey: v.optional(v.string()),
    }),
  ),
  validator('header', v.partial(v.object({ 'x-api-key': v.string() }))),
  (c) => { throw new Error('Not implemented') },
)
