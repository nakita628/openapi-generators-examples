import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { CssSchema, LabelIdsSchema, ListCssesResponseSchema } from '../components'

export const cssGroupIdHandler = new Hono()
  .get(
    '/:cssGroupId/csses',
    describeRoute({
      description: 'Lists CSS domains affiliated with a CSS group.',
      operationId: 'content.csses.list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ListCssesResponseSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
      tags: ['csses'],
    }),
    validator('param', type({ cssGroupId: 'string' })),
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
        'pageSize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pageToken?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:cssGroupId/csses/:cssDomainId',
    describeRoute({
      description: 'Retrieves a single CSS domain by ID.',
      operationId: 'content.csses.get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CssSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
      tags: ['csses'],
    }),
    validator('param', type({ cssGroupId: 'string', cssDomainId: 'string' })),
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
  .post(
    '/:cssGroupId/csses/:cssDomainId/updatelabels',
    describeRoute({
      description: 'Updates labels that are assigned to a CSS domain by its CSS group.',
      operationId: 'content.csses.updatelabels',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CssSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
      tags: ['csses'],
    }),
    validator('param', type({ cssGroupId: 'string', cssDomainId: 'string' })),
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
    validator('json', LabelIdsSchema),
    (c) => { throw new Error('Not implemented') },
  )
