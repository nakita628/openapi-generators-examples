import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
          content: { 'application/json': { schema: resolver(type(StorySchema).array()) } },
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
      type({
        'include_relationships?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'include_outline?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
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
    validator(
      'query',
      type({
        'include_outline?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    validator('json', OutlineSchema),
    (c) => { throw new Error('Not implemented') },
  )
