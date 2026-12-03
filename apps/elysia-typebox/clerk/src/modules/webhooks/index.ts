import { Elysia, t } from 'elysia'
import { ClerkErrorSchema, ClerkErrorsSchema, SvixURLSchema } from '../../components/schemas'
import { WebhooksModel } from './model'

export const webhooks = new Elysia()
  .model({ ClerkError: ClerkErrorSchema, ClerkErrors: ClerkErrorsSchema, SvixURL: SvixURLSchema })
  .post('/webhooks/svix', () => { throw new Error('Not implemented') }, {
    response: { 200: 'SvixURL', 400: 'ClerkErrors' },
    detail: {
      tags: ['Webhooks'],
      summary: 'Create a Svix app',
      description: 'Create a Svix app and associate it with the current instance',
      operationId: 'CreateSvixApp',
    },
  })
  .delete('/webhooks/svix', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void(), 400: 'ClerkErrors' },
    detail: {
      tags: ['Webhooks'],
      summary: 'Delete a Svix app',
      description: 'Delete a Svix app and disassociate it from the current instance',
      operationId: 'DeleteSvixApp',
    },
  })
  .post('/webhooks/svix_url', () => { throw new Error('Not implemented') }, {
    response: { 200: 'SvixURL', 400: 'ClerkErrors' },
    detail: {
      tags: ['Webhooks'],
      summary: 'Create a Svix Dashboard URL',
      description:
        "Generate a new URL for accessing the Svix's management dashboard for that particular instance",
      operationId: 'GenerateSvixAuthURL',
    },
  })
