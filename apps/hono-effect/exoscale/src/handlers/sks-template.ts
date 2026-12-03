import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const sksTemplateHandler = new Hono().get(
  '/sks-template/:kube-version/:variant',
  sValidator(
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
