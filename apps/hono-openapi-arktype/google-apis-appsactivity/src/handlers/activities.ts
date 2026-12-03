import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { ListActivitiesResponseSchema } from '../components'

export const activitiesHandler = new Hono().get(
  '/activities',
  describeRoute({
    description:
      'Returns a list of activities visible to the current logged in user. Visible activities are determined by the visibility settings of the object that was acted on, e.g. Drive files a user can see. An activity is a record of past events. Multiple events may be merged if they are similar. A request is scoped to activities from a given Google service using the source parameter.',
    operationId: 'appsactivity.activities.list',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(ListActivitiesResponseSchema) } },
        description: 'Successful response',
      },
    },
    security: [
      {
        Oauth2: ['https://www.googleapis.com/auth/activity'],
        Oauth2c: ['https://www.googleapis.com/auth/activity'],
      },
    ],
    tags: ['activities'],
  }),
  validator(
    'query',
    type({
      'alt?': "'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'userIp?': 'string',
      'drive.ancestorId?': 'string',
      'drive.fileId?': 'string',
      'groupingStrategy?': "'driveUi' | 'none'",
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
      'source?': 'string',
      'userId?': 'string',
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
