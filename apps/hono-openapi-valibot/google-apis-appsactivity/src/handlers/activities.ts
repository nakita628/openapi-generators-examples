import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.partial(
      v.object({
        alt: v.literal('json'),
        fields: v.string(),
        key: v.string(),
        oauth_token: v.string(),
        prettyPrint: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        quotaUser: v.string(),
        userIp: v.string(),
        'drive.ancestorId': v.string(),
        'drive.fileId': v.string(),
        groupingStrategy: v.picklist(['driveUi', 'none']),
        pageSize: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        pageToken: v.string(),
        source: v.string(),
        userId: v.string(),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
