import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
          content: { 'application/json': { schema: resolver(v.array(StorySchema)) } },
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
      v.partial(
        v.object({
          include_relationships: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          include_outline: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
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
      v.partial(
        v.object({
          include_outline: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    validator('json', OutlineSchema),
    (c) => { throw new Error('Not implemented') },
  )
