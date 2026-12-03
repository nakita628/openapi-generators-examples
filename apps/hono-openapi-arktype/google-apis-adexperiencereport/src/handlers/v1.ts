import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
      }),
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
    validator('param', type({ name: 'string' })),
    validator(
      'query',
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
