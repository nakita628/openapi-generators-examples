import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'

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
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  'active-template': Schema.optionalKey(Schema.String.check(Schema.isUUID())),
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
    Schema.toStandardSchemaV1(
      Schema.Struct({
        'kube-version': Schema.String,
        variant: Schema.Literals(['standard', 'nvidia']),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
