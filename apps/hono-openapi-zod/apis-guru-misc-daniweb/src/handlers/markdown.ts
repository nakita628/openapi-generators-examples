import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        text_emoticons: z.stringbool().default(false).exactOptional(),
        text_raw: z.string(),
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
