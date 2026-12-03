import { Hono } from 'hono'
import { describeRoute } from 'hono-openapi'
import { ClerkErrorsResponse, SvixURLResponse } from '../components'

export const webhooksHandler = new Hono()
  .post(
    '/webhooks/svix',
    describeRoute({
      operationId: 'CreateSvixApp',
      summary: 'Create a Svix app',
      description: 'Create a Svix app and associate it with the current instance',
      tags: ['Webhooks'],
      responses: { '200': SvixURLResponse, '400': ClerkErrorsResponse },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/webhooks/svix',
    describeRoute({
      operationId: 'DeleteSvixApp',
      summary: 'Delete a Svix app',
      description: 'Delete a Svix app and disassociate it from the current instance',
      tags: ['Webhooks'],
      responses: {
        '204': { description: 'Svix app was successfully deleted' },
        '400': ClerkErrorsResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/webhooks/svix_url',
    describeRoute({
      operationId: 'GenerateSvixAuthURL',
      summary: 'Create a Svix Dashboard URL',
      description:
        "Generate a new URL for accessing the Svix's management dashboard for that particular instance",
      tags: ['Webhooks'],
      responses: { '200': SvixURLResponse, '400': ClerkErrorsResponse },
    }),
    (c) => { throw new Error('Not implemented') },
  )
