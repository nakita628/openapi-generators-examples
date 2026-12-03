import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        jurisdiction: z
          .string()
          .meta({ description: 'Filter by jurisdiction name or ID.' })
          .exactOptional(),
        classification: CommitteeClassificationSchema.exactOptional(),
        parent: z
          .string()
          .meta({ description: 'ocd-organization ID of parent committee.' })
          .exactOptional(),
        chamber: OrgClassificationSchema.meta({
          description: 'Chamber of committee, generally upper or lower.',
        }).exactOptional(),
        include: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(CommitteeIncludeSchema),
          )
          .default([])
          .meta({ description: 'Additional includes for the Committee response.' })
          .exactOptional(),
        apikey: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(1)
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(20)
          .exactOptional(),
      }),
    ),
    validator('header', z.object({ 'x-api-key': z.string().exactOptional() })),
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
    validator('param', z.object({ committee_id: z.string() })),
    validator(
      'query',
      z.object({
        include: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(CommitteeIncludeSchema),
          )
          .default([])
          .meta({ description: 'Additional includes for the Committee response.' })
          .exactOptional(),
        apikey: z.string().exactOptional(),
      }),
    ),
    validator('header', z.object({ 'x-api-key': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
