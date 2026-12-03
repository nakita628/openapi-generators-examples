import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  EmptyResponseSchema,
  StoryBaseSchema,
  StoryResponseSchema,
  BadRequestResponse,
  ForbiddenResponse,
  InternalServerErrorResponse,
  NotFoundResponse,
  UnauthorizedResponse,
} from '../components'

export const storiesHandler = new Hono()
  .get(
    '/stories/:story_gid',
    describeRoute({
      description: 'Returns the full record for a single story.',
      operationId: 'getStory',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({ 'data?': StoryResponseSchema })) },
          },
          description: 'Successfully retrieved the specified story.',
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      summary: 'Get a story',
      tags: ['Stories'],
    }),
    validator('param', type({ story_gid: 'string' })),
    validator(
      'query',
      type({
        'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'opt_fields?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/stories/:story_gid',
    describeRoute({
      description:
        'Updates the story and returns the full record for the updated story. Only comment stories can have their text updated, and only comment stories and attachment stories can be pinned. Only one of `text` and `html_text` can be specified.',
      operationId: 'updateStory',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({ 'data?': StoryResponseSchema })) },
          },
          description: 'Successfully retrieved the specified story.',
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      summary: 'Update a story',
      tags: ['Stories'],
    }),
    validator('param', type({ story_gid: 'string' })),
    validator(
      'query',
      type({
        'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'opt_fields?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    validator('json', type({ 'data?': StoryBaseSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/stories/:story_gid',
    describeRoute({
      description:
        'Deletes a story. A user can only delete stories they have created.\n\nReturns an empty data record.',
      operationId: 'deleteStory',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({ 'data?': EmptyResponseSchema })) },
          },
          description: 'Successfully deleted the specified story.',
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotFoundResponse,
        '500': InternalServerErrorResponse,
      },
      summary: 'Delete a story',
      tags: ['Stories'],
    }),
    validator('param', type({ story_gid: 'string' })),
    validator(
      'query',
      type({
        'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'opt_fields?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
