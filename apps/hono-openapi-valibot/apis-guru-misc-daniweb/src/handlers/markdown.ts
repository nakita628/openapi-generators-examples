import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { EndpointGetMarkdownEmoticonsSchema, EndpointPostMarkdownSchema } from '../components'

export const markdownHandler = new Hono()
  .post(
    '/markdown',
    describeRoute({
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(EndpointPostMarkdownSchema) } },
          description: 'Valid Response',
        },
      },
      security: [{ explicit_flow: ['basic'] }, { implicit_flow: ['basic'] }],
      tags: ['markdown'],
    }),
    validator(
      'form',
      v.object({
        text_emoticons: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        text_raw: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/markdown/emoticons',
    describeRoute({
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(EndpointGetMarkdownEmoticonsSchema) } },
          description: 'Valid Response',
        },
      },
      security: [{ explicit_flow: ['basic'] }, { implicit_flow: ['basic'] }],
      tags: ['markdown'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
