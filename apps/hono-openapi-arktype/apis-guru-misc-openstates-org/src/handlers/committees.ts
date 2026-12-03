import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      type({
        'jurisdiction?': type('string').describe('Filter by jurisdiction name or ID.'),
        'classification?': CommitteeClassificationSchema,
        'parent?': type('string').describe('ocd-organization ID of parent committee.'),
        'chamber?': OrgClassificationSchema.describe(
          'Chamber of committee, generally upper or lower.',
        ),
        'include?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(CommitteeIncludeSchema).array(),
          )
          .describe('Additional includes for the Committee response.'),
        'apikey?': 'string',
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('header', type({ 'x-api-key?': 'string' })),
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
    validator('param', type({ committee_id: 'string' })),
    validator(
      'query',
      type({
        'include?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(CommitteeIncludeSchema).array(),
          )
          .describe('Additional includes for the Committee response.'),
        'apikey?': 'string',
      }),
    ),
    validator('header', type({ 'x-api-key?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
