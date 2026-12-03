import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { DetectionsSchema, ErrorResponseSchema, ErrorSlowDownSchema } from '../components'

export const detectHandler = new Hono().post(
  '/detect',
  describeRoute({
    description: '',
    responses: {
      '200': {
        content: { '*/*': { schema: resolver(DetectionsSchema) } },
        description: 'Detections',
      },
      '400': {
        content: { '*/*': { schema: resolver(ErrorResponseSchema) } },
        description: 'Invalid request',
      },
      '403': {
        content: { '*/*': { schema: resolver(ErrorResponseSchema) } },
        description: 'Banned',
      },
      '429': {
        content: { '*/*': { schema: resolver(ErrorSlowDownSchema) } },
        description: 'Slow down',
      },
      '500': {
        content: { '*/*': { schema: resolver(ErrorResponseSchema) } },
        description: 'Detection error',
      },
    },
    summary: 'Detect the language of a single text',
    tags: ['translate'],
  }),
  validator(
    'form',
    v.pipe(v.string(), v.metadata({ examples: ['xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx'] })),
  ),
  (c) => { throw new Error('Not implemented') },
)
