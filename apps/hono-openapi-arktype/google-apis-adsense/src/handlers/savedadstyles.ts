import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { SavedAdStyleSchema, SavedAdStylesSchema } from '../components'

export const savedadstylesHandler = new Hono()
  .get(
    '/savedadstyles',
    describeRoute({
      description: "List all saved ad styles in the user's account.",
      operationId: 'adsense.savedadstyles.list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SavedAdStylesSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/adsense'],
          Oauth2c: ['https://www.googleapis.com/auth/adsense'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/adsense.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/adsense.readonly'],
        },
      ],
      tags: ['savedadstyles'],
    }),
    validator(
      'query',
      type({
        'alt?': "'csv' | 'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'userIp?': 'string',
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 10000'),
        'pageToken?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/savedadstyles/:savedAdStyleId',
    describeRoute({
      description: "Get a specific saved ad style from the user's account.",
      operationId: 'adsense.savedadstyles.get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SavedAdStyleSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/adsense'],
          Oauth2c: ['https://www.googleapis.com/auth/adsense'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/adsense.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/adsense.readonly'],
        },
      ],
      tags: ['savedadstyles'],
    }),
    validator('param', type({ savedAdStyleId: 'string' })),
    validator(
      'query',
      type({
        'alt?': "'csv' | 'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'userIp?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
