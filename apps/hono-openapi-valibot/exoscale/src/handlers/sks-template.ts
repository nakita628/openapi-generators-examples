import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

export const sksTemplateHandler = new Hono().get(
  '/sks-template/:kube-version/:variant',
  describeRoute({
    tags: ['nodepool-template'],
    responses: {
      '200': {
        description: '200',
        content: {
          'application/json': {
            schema: resolver(
              v.partial(
                v.object({
                  'active-template': v.pipe(
                    v.string(),
                    v.regex(
                      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                    ),
                  ),
                }),
              ),
            ),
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
    v.object({ 'kube-version': v.string(), variant: v.picklist(['standard', 'nvidia']) }),
  ),
  (c) => { throw new Error('Not implemented') },
)
