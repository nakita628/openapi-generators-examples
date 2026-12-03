import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

export const sksTemplateHandler = new Hono().get(
  '/sks-template/:kube-version/:variant',
  describeRoute({
    tags: ['nodepool-template'],
    responses: {
      '200': {
        description: '200',
        content: {
          'application/json': {
            schema: resolver(z.object({ 'active-template': z.uuid().exactOptional() })),
          },
        },
      },
    },
    description: 'Get the active template for a given kube version and variant (standard | nvidia)',
    summary: '',
    operationId: 'get-active-nodepool-template',
  }),
  validator(
    'param',
    z.object({ 'kube-version': z.string(), variant: z.enum(['standard', 'nvidia']) }),
  ),
  (c) => { throw new Error('Not implemented') },
)
