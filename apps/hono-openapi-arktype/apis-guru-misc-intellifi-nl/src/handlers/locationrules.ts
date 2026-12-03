import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
                type(ResponseEnvelopeSchema).and(
                  type({ 'results?': type(LocationRuleSchema).array() }),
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
      type({
        'after?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'after_id?': 'string',
        'before?': 'string',
        'before_id?': 'string',
        'from?': 'string',
        'from_id?': 'string',
        'id_only?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'populate?': 'string',
        'results_only?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'select?': 'string',
        'sort?': 'string',
        'until?': 'string',
        'until_id?': 'string',
        'timeout_s?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'id?': IdReadOnlySchema,
        'time_created?': TimeCreatedSchema,
        'time_updated?': TimeUpdatedSchema,
        'label?': LabelSchema,
        'type?': LocationRuleTypeSchema,
        'enabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Whether this rule should be in effect (`true`) or on hold (`false`).'),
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
    validator('param', type({ id: 'string' })),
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
    validator('param', type({ id: 'string' })),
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
    validator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
