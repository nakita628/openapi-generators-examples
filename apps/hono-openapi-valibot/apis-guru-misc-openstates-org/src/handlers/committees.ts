import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  CommitteeSchema,
  CommitteeClassificationSchema,
  CommitteeIncludeSchema,
  CommitteeListSchema,
  HTTPValidationErrorSchema,
  OrgClassificationSchema,
} from '../components'

export const committeesHandler = new Hono()
  .get(
    '/committees',
    describeRoute({
      operationId: 'committee_list_committees_get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CommitteeListSchema) } },
          description: 'Successful Response',
        },
        '422': {
          content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
          description: 'Validation Error',
        },
      },
      summary: 'Committee List',
      tags: ['committees'],
    }),
    validator(
      'query',
      v.object({
        jurisdiction: v.optional(
          v.pipe(v.string(), v.description('Filter by jurisdiction name or ID.')),
        ),
        classification: v.optional(CommitteeClassificationSchema),
        parent: v.optional(
          v.pipe(v.string(), v.description('ocd-organization ID of parent committee.')),
        ),
        chamber: v.optional(
          v.pipe(
            OrgClassificationSchema,
            v.description('Chamber of committee, generally upper or lower.'),
          ),
        ),
        include: v.pipe(
          v.optional(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(CommitteeIncludeSchema),
            ),
            [],
          ),
          v.description('Additional includes for the Committee response.'),
        ),
        apikey: v.optional(v.string()),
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
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
      }),
    ),
    validator('header', v.partial(v.object({ 'x-api-key': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/committees/:committee_id',
    describeRoute({
      description: 'Get details on a single committee by ID.',
      operationId: 'committee_detail_committees__committee_id__get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CommitteeSchema) } },
          description: 'Successful Response',
        },
        '422': {
          content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
          description: 'Validation Error',
        },
      },
      summary: 'Committee Detail',
      tags: ['committees'],
    }),
    validator('param', v.object({ committee_id: v.string() })),
    validator(
      'query',
      v.object({
        include: v.pipe(
          v.optional(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(CommitteeIncludeSchema),
            ),
            [],
          ),
          v.description('Additional includes for the Committee response.'),
        ),
        apikey: v.optional(v.string()),
      }),
    ),
    validator('header', v.partial(v.object({ 'x-api-key': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
