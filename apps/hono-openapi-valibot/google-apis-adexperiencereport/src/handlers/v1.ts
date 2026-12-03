import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { SiteSummaryResponseSchema, ViolatingSitesResponseSchema } from '../components'

export const v1Handler = new Hono()
  .get(
    '/v1/violatingSites',
    describeRoute({
      description:
        'Lists sites that are failing in the Ad Experience Report on at least one platform.',
      operationId: 'adexperiencereport.violatingSites.list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ViolatingSitesResponseSchema) } },
          description: 'Successful response',
        },
      },
      tags: ['violatingSites'],
    }),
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
  .get(
    '/v1/:name',
    describeRoute({
      description: "Gets a site's Ad Experience Report summary.",
      operationId: 'adexperiencereport.sites.get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SiteSummaryResponseSchema) } },
          description: 'Successful response',
        },
      },
      tags: ['sites'],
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
