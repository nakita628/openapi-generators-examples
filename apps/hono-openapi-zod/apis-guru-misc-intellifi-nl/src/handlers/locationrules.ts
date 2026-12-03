import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  IdReadOnlySchema,
  LabelSchema,
  LocationRuleSchema,
  LocationRuleTypeSchema,
  LocationRuleUpdateSchema,
  ResponseEnvelopeSchema,
  TimeCreatedSchema,
  TimeUpdatedSchema,
  _200OkDeleteResponse,
  _200OkPutResponse,
  OkPostResponse,
} from '../components'

export const locationrulesHandler = new Hono()
  .get(
    '/locationrules',
    describeRoute({
      operationId: 'getLocationRules',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.intersection(
                  ResponseEnvelopeSchema,
                  z.object({ results: z.array(LocationRuleSchema).exactOptional() }),
                ),
              ),
            },
          },
          description: 'A JSON object containing a list of location rules',
        },
      },
      summary: 'Get all location rules',
      tags: ['locationrules'],
    }),
    validator(
      'query',
      z.object({
        after: z.iso.datetime({ offset: true }).exactOptional(),
        after_id: z.string().exactOptional(),
        before: z.string().exactOptional(),
        before_id: z.string().exactOptional(),
        from: z.string().exactOptional(),
        from_id: z.string().exactOptional(),
        id_only: z.stringbool().default(false).exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        populate: z.string().exactOptional(),
        results_only: z.stringbool().default(false).exactOptional(),
        select: z.string().exactOptional(),
        sort: z.string().default('-id').exactOptional(),
        until: z.string().exactOptional(),
        until_id: z.string().exactOptional(),
        timeout_s: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        id: IdReadOnlySchema.exactOptional(),
        time_created: TimeCreatedSchema.exactOptional(),
        time_updated: TimeUpdatedSchema.exactOptional(),
        label: LabelSchema.exactOptional(),
        type: LocationRuleTypeSchema.exactOptional(),
        enabled: z
          .stringbool()
          .meta({
            description: 'Whether this rule should be in effect (`true`) or on hold (`false`).',
            examples: [true],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/locationrules',
    describeRoute({
      operationId: 'addLocationRule',
      responses: { '200': OkPostResponse },
      summary: 'Create location rule',
      tags: ['locationrules'],
    }),
    validator('json', LocationRuleUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/locationrules/:id',
    describeRoute({
      operationId: 'getLocationRuleById',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LocationRuleSchema) } },
          description: 'A JSON object containing the location rule',
        },
      },
      summary: 'Get location rule',
      tags: ['locationrules'],
    }),
    validator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/locationrules/:id',
    describeRoute({
      operationId: 'updateLocationRule',
      responses: { '200': _200OkPutResponse },
      summary: 'Update existing location rule',
      tags: ['locationrules'],
    }),
    validator('param', z.object({ id: z.string() })),
    validator('json', LocationRuleUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/locationrules/:id',
    describeRoute({
      operationId: 'deleteLocationRule',
      responses: { '200': _200OkDeleteResponse },
      summary: 'Delete location rule',
      tags: ['locationrules'],
    }),
    validator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
