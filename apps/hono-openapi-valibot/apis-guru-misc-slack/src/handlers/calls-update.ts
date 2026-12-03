import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../components'

export const callsUpdateHandler = new Hono().post(
  '/calls.update',
  describeRoute({
    description: 'Updates information about a Call.',
    externalDocs: {
      description: 'API method documentation',
      url: 'https://api.slack.com/methods/calls.update',
    },
    operationId: 'calls_update',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: { response: { value: { ok: true } } },
            schema: resolver(
              v.pipe(
                v.looseObject({ ok: DefsOkTrueSchema }),
                v.description(
                  'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
                ),
              ),
            ),
          },
        },
        description: 'Typical success response',
      },
      default: {
        content: {
          'application/json': {
            examples: { response: { value: { error: 'invalid_auth', ok: false } } },
            schema: resolver(
              v.pipe(
                v.looseObject({ ok: DefsOkFalseSchema }),
                v.description(
                  'This method either only returns a brief _not OK_ response or a verbose schema is not available for this method.',
                ),
              ),
            ),
          },
        },
        description: 'Typical error response',
      },
    },
    security: [{ slackAuth: ['calls:write'] }],
    tags: ['calls'],
  }),
  validator('header', v.object({ token: v.string() })),
  validator(
    'form',
    v.object({
      desktop_app_join_url: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'When supplied, available Slack clients will attempt to directly launch the 3rd-party Call with this URL.',
          ),
        ),
      ),
      id: v.pipe(
        v.string(),
        v.description('`id` returned by the [`calls.add`](/methods/calls.add) method.'),
      ),
      join_url: v.optional(
        v.pipe(v.string(), v.description('The URL required for a client to join the Call.')),
      ),
      title: v.optional(v.pipe(v.string(), v.description('The name of the Call.'))),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
