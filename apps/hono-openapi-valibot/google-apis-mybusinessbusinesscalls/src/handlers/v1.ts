import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { BusinessCallsSettingsSchema, ListBusinessCallsInsightsResponseSchema } from '../components'

export const v1Handler = new Hono()
  .get(
    '/v1/:name',
    describeRoute({
      description: 'Returns the Business calls settings resource for the given location.',
      operationId: 'mybusinessbusinesscalls.locations.getBusinesscallssettings',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(BusinessCallsSettingsSchema) } },
          description: 'Successful response',
        },
      },
      tags: ['locations'],
    }),
    validator('param', v.object({ name: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/:name',
    describeRoute({
      description: 'Updates the Business call settings for the specified location.',
      operationId: 'mybusinessbusinesscalls.locations.updateBusinesscallssettings',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(BusinessCallsSettingsSchema) } },
          description: 'Successful response',
        },
      },
      tags: ['locations'],
    }),
    validator('param', v.object({ name: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          updateMask: v.string(),
        }),
      ),
    ),
    validator('json', BusinessCallsSettingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/:parent/businesscallsinsights',
    describeRoute({
      description: 'Returns insights for Business calls for a location.',
      operationId: 'mybusinessbusinesscalls.locations.businesscallsinsights.list',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(ListBusinessCallsInsightsResponseSchema) },
          },
          description: 'Successful response',
        },
      },
      tags: ['locations'],
    }),
    validator('param', v.object({ parent: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          filter: v.string(),
          pageSize: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          pageToken: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
