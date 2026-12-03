import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { ForumPostSearchResponseSchema } from '../components'

export const communityContentHandler = new Hono().get(
  '/CommunityContent/Get/:sort/:mediaFilter/:page/',
  describeRoute({
    deprecated: false,
    description: 'Returns community content.',
    operationId: 'CommunityContent.GetCommunityContent',
    responses: {
      '200': {
        content: {
          '*/*': {
            schema: resolver(
              z.object({
                DetailedErrorTrace: z.string().exactOptional(),
                ErrorCode: z.int32().exactOptional(),
                ErrorStatus: z.string().exactOptional(),
                Message: z.string().exactOptional(),
                MessageData: z.record(z.string(), z.string()).exactOptional(),
                Response: ForumPostSearchResponseSchema.exactOptional(),
                ThrottleSeconds: z.int32().exactOptional(),
              }),
            ),
          },
        },
        description:
          'Look at the Response property for more information about the nature of this response',
      },
    },
    tags: ['CommunityContent'],
  }),
  validator(
    'param',
    z.object({
      mediaFilter: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      page: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      sort: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
