import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      type({
        'text_emoticons?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        text_raw: 'string',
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
