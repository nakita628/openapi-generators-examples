import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
                v.intersect([
                  ResponseEnvelopeSchema,
                  v.partial(v.object({ results: v.array(LocationRuleSchema) })),
                ]),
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
      v.object({
        after: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        after_id: v.optional(v.string()),
        before: v.optional(v.string()),
        before_id: v.optional(v.string()),
        from: v.optional(v.string()),
        from_id: v.optional(v.string()),
        id_only: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        populate: v.optional(v.string()),
        results_only: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        select: v.optional(v.string()),
        sort: v.optional(v.string(), '-id'),
        until: v.optional(v.string()),
        until_id: v.optional(v.string()),
        timeout_s: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        id: v.optional(IdReadOnlySchema),
        time_created: v.optional(TimeCreatedSchema),
        time_updated: v.optional(TimeUpdatedSchema),
        label: v.optional(LabelSchema),
        type: v.optional(LocationRuleTypeSchema),
        enabled: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description('Whether this rule should be in effect (`true`) or on hold (`false`).'),
            v.metadata({ examples: [true] }),
          ),
        ),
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
    validator('param', v.object({ id: v.string() })),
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
    validator('param', v.object({ id: v.string() })),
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
    validator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
