import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'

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
    z.object({
      message: z.string().meta({ description: 'The message.' }),
      meta: z
        .string()
        .meta({
          description:
            'Extra information set by the client that may be useful to contextualize the feedback (eg. operating system details, browser details, app details, device details).\n',
        })
        .exactOptional(),
      subject: z.string().meta({ description: 'The subject.' }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
