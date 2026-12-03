import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  SessionSchema,
  ViewSchema,
  BadrequestResponse,
  ForbiddenResponse,
  NotfoundResponse,
  SuccessResponseNoContentResponse,
  UnauthorizedResponse,
} from '../components'

export const sessionsHandler = new Hono()
  .get(
    '/sessions/:session_id',
    describeRoute({
      description: 'Get session metadata',
      operationId: 'session_id_get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SessionSchema) } },
          description: 'A session object',
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotfoundResponse,
      },
      summary: 'Sessions: Get',
      tags: ['Sessions'],
    }),
    validator(
      'param',
      v.object({
        session_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          include_relationships: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sessions/:session_id',
    describeRoute({
      description: 'Remove a session and dependant data.',
      operationId: 'session_id_delete',
      responses: {
        '204': SuccessResponseNoContentResponse,
        '400': BadrequestResponse,
        '401': UnauthorizedResponse,
        '404': NotfoundResponse,
      },
      summary: 'Sessions: Delete by Id',
      tags: ['Sessions'],
    }),
    validator(
      'param',
      v.object({
        session_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sessions/:session_id/views',
    describeRoute({
      description: 'Get data for all views in a session',
      operationId: 'sessions_id_views_get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(ViewSchema)) } },
          description: 'A List of session views',
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotfoundResponse,
      },
      summary: 'Views: List Session Views',
      tags: ['Views'],
    }),
    validator(
      'param',
      v.object({
        session_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sessions/:session_id/views',
    describeRoute({
      description: 'Create a page view object for a viewing session',
      operationId: 'sessions_id_views_post',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ViewSchema) } },
          description: 'A new view object',
        },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '404': NotfoundResponse,
      },
      summary: 'Views: Create A Session View',
      tags: ['Views'],
    }),
    validator(
      'param',
      v.object({
        session_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator(
      'json',
      v.pipe(
        v.object({
          activeMSecs: v.optional(v.pipe(v.number(), v.integer())),
          additional: v.optional(v.string()),
          endTime: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          pageNumber: v.pipe(v.number(), v.integer()),
          startTime: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        }),
        v.description('A page view required a page number from the story outline to be created'),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
