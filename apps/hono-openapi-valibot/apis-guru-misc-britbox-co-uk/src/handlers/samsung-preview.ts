import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { SamsungPreviewSchema, ServiceErrorSchema } from '../components'

export const samsungPreviewHandler = new Hono().get(
  '/samsung-preview',
  describeRoute({
    description:
      "Returns public preview for Samsung based on the page '/samsung-preview' configured in PresentationManager.\nThere is a hard limit of max 40 items to be returned. It splits evenly items count into the page rows, remaining items are added into the first row.\n",
    operationId: 'getPublicPreview',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(SamsungPreviewSchema) } },
        description: 'The samsung public preview requested.',
      },
      '400': {
        content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
        description: 'Bad request.',
      },
      '404': {
        content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
        description: 'Not found.',
      },
      '415': {
        content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
        description: 'Unsupported Media Type',
      },
      '500': {
        content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
        description: 'Internal server error.',
      },
      default: {
        content: { 'application/json': { schema: resolver(ServiceErrorSchema) } },
        description: 'Service error.',
      },
    },
    tags: ['itv'],
  }),
  (c) => { throw new Error('Not implemented') },
)
