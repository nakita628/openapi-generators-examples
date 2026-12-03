import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { FrontendSettingsSchema } from '../components'

export const frontendHandler = new Hono().get(
  '/frontend/settings',
  describeRoute({
    description: '',
    responses: {
      '200': {
        content: { '*/*': { schema: resolver(FrontendSettingsSchema) } },
        description: 'frontend settings',
      },
    },
    summary: 'Retrieve frontend specific settings',
    tags: ['frontend'],
  }),
  (c) => { throw new Error('Not implemented') },
)
