import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'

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
    type({
      message: type('string').describe('The message.'),
      'meta?': type('string').describe(
        'Extra information set by the client that may be useful to contextualize the feedback (eg. operating system details, browser details, app details, device details).\n',
      ),
      subject: type('string').describe('The subject.'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
