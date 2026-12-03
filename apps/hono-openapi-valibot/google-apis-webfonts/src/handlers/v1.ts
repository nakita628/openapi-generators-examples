import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { WebfontListSchema } from '../components'

export const v1Handler = new Hono().get(
  '/v1/webfonts',
  describeRoute({
    description: 'Retrieves the list of fonts currently served by the Google Fonts Developer API.',
    operationId: 'webfonts.webfonts.list',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(WebfontListSchema) } },
        description: 'Successful response',
      },
    },
    tags: ['webfonts'],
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
        capability: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['CAPABILITY_UNSPECIFIED', 'WOFF2', 'VF'])),
        ),
        family: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        sort: v.picklist(['SORT_UNDEFINED', 'ALPHA', 'DATE', 'POPULARITY', 'STYLE', 'TRENDING']),
        subset: v.string(),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
