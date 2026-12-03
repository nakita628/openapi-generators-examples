import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      alt: z.literal('json').exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      userIp: z.string().exactOptional(),
      'drive.ancestorId': z.string().exactOptional(),
      'drive.fileId': z.string().exactOptional(),
      groupingStrategy: z.enum(['driveUi', 'none']).exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      pageToken: z.string().exactOptional(),
      source: z.string().exactOptional(),
      userId: z.string().exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
