import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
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
    validator('param', z.object({ name: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
