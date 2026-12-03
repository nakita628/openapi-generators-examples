import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'

export const digestAuthHandler = new Hono()
  .get(
    '/digest-auth/:qop/:user/:passwd',
    describeRoute({
      responses: {
        '200': { description: 'Sucessful authentication.' },
        '401': { description: 'Unsuccessful authentication.' },
      },
      summary: 'Prompts the user for authorization using Digest Auth.',
      tags: ['Auth'],
    }),
    validator('param', z.object({ qop: z.string(), user: z.string(), passwd: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/digest-auth/:qop/:user/:passwd/:algorithm',
    describeRoute({
      responses: {
        '200': { description: 'Sucessful authentication.' },
        '401': { description: 'Unsuccessful authentication.' },
      },
      summary: 'Prompts the user for authorization using Digest Auth + Algorithm.',
      tags: ['Auth'],
    }),
    validator(
      'param',
      z.object({
        qop: z.string(),
        user: z.string(),
        passwd: z.string(),
        algorithm: z.string().default('MD5'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/digest-auth/:qop/:user/:passwd/:algorithm/:stale_after',
    describeRoute({
      description: 'allow settings the stale_after argument.\n',
      responses: {
        '200': { description: 'Sucessful authentication.' },
        '401': { description: 'Unsuccessful authentication.' },
      },
      summary: 'Prompts the user for authorization using Digest Auth + Algorithm.',
      tags: ['Auth'],
    }),
    validator(
      'param',
      z.object({
        qop: z.string(),
        user: z.string(),
        passwd: z.string(),
        algorithm: z.string().default('MD5'),
        stale_after: z.string().default('never'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
