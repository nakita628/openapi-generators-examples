import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  OutlineSchema,
  StorySchema,
  BadrequestResponse,
  NotfoundResponse,
  StoryResponse,
  UnauthorizedResponse,
  UnprocessableEntityResponse,
  UnsupportedMediaTypeResponse,
} from '../components'

export const rootHandler = new Hono()
  .get(
    '/',
    describeRoute({
      description:
        'Returns a list of stories for this user identifie via the access token presentated to the api',
      operationId: 'story_get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(StorySchema)) } },
          description: 'List of stories for this user',
        },
        '400': BadrequestResponse,
        '401': UnauthorizedResponse,
        '404': NotfoundResponse,
      },
      summary: 'Story: Get List of User Stories',
      tags: ['Story'],
    }),
    validator(
      'query',
      z.object({
        include_relationships: z.stringbool().exactOptional(),
        include_outline: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/',
    describeRoute({
      description: 'Upload new story to presalytics api',
      operationId: 'story_post',
      responses: {
        '200': StoryResponse,
        '415': UnsupportedMediaTypeResponse,
        '422': UnprocessableEntityResponse,
      },
      summary: 'Story: Upload',
      tags: ['Story'],
    }),
    validator('query', z.object({ include_outline: z.stringbool().exactOptional() })),
    validator('json', OutlineSchema),
    (c) => { throw new Error('Not implemented') },
  )
