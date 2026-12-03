import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'

export const feedbackHandler = new Hono().post(
  '/feedback',
  describeRoute({
    description: 'Allows users to send feedback about the trashnothing.com site or apps.',
    operationId: 'send_feedback',
    responses: { '200': { description: 'The feedback has been sent.' } },
    summary: 'Send feedback',
    tags: ['misc'],
  }),
  validator(
    'form',
    v.object({
      message: v.pipe(v.string(), v.description('The message.')),
      meta: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Extra information set by the client that may be useful to contextualize the feedback (eg. operating system details, browser details, app details, device details).\n',
          ),
        ),
      ),
      subject: v.pipe(v.string(), v.description('The subject.')),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
