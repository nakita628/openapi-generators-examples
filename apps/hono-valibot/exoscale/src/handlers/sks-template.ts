import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const sksTemplateHandler = new Hono().get(
  '/sks-template/:kube-version/:variant',
  sValidator(
    'param',
    v.object({ 'kube-version': v.string(), variant: v.picklist(['standard', 'nvidia']) }),
  ),
  (c) => { throw new Error('Not implemented') },
)
