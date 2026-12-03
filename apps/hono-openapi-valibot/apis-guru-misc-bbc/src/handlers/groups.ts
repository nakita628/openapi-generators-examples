import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { ErrorModelSchema, NitroSchema } from '../components'

export const groupsHandler = new Hono().get(
  '/groups',
  describeRoute({
    description:
      'Long-lived curated collections of programmes and more, including Collections, Seasons, Franchises and Galleries',
    operationId: 'listGroups',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(NitroSchema) },
          'application/xml': { schema: resolver(NitroSchema) },
        },
        description: 'Nitro response',
      },
      default: {
        content: {
          'application/json': { schema: resolver(ErrorModelSchema) },
          'application/xml': { schema: resolver(ErrorModelSchema) },
        },
        description: 'Unexpected error',
      },
    },
    summary: 'Find metadata for curated groups: seasons, collections, galleries or franchises',
    tags: ['feeds'],
  }),
  validator(
    'query',
    v.object({
      sort: v.optional(v.literal('pid')),
      sort_direction: v.optional(v.literal('descending')),
      mixin: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['alternate_images', 'group_for', 'images', 'related_links'])),
        ),
      ),
      for_descendants_of: v.optional(
        v.pipe(v.string(), v.regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/), v.minCodePoints(8)),
      ),
      for_programme: v.optional(
        v.pipe(v.string(), v.regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/), v.minCodePoints(8)),
      ),
      group: v.optional(
        v.pipe(v.string(), v.regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/), v.minCodePoints(8)),
      ),
      group_type: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['collection', 'franchise', 'gallery', 'season'])),
        ),
      ),
      member: v.optional(
        v.pipe(v.string(), v.regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/), v.minCodePoints(8)),
      ),
      page: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
          ),
          '1',
        ),
        v.metadata({ default: 1 }),
      ),
      page_size: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 300 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(300),
          ),
          '10',
        ),
        v.metadata({ default: 10 }),
      ),
      partner_id: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(v.string(), v.regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/), v.minCodePoints(8)),
          ),
        ),
      ),
      partner_pid: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.optional(
              v.pipe(v.string(), v.regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/), v.minCodePoints(8)),
              's0000001',
            ),
          ),
        ),
      ),
      pid: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(v.string(), v.regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/), v.minCodePoints(8)),
          ),
        ),
      ),
      q: v.optional(v.string()),
      embargoed: v.optional(v.picklist(['include', 'exclude', 'only'])),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
