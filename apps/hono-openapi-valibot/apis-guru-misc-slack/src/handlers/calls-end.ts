import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../components'

export const callsEndHandler = new Hono().post(
  '/calls.end',
  describeRoute({
    description: 'Ends a Call.',
    externalDocs: {
      description: 'API method documentation',
      url: 'https://api.slack.com/methods/calls.end',
    },
    operationId: 'calls_end',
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
      duration: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.description('Call duration in seconds'),
        ),
      ),
      id: v.pipe(
        v.string(),
        v.description(
          '`id` returned when registering the call using the [`calls.add`](/methods/calls.add) method.',
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
