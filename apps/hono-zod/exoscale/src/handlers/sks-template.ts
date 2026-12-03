import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const sksTemplateHandler = new Hono().get(
  '/sks-template/:kube-version/:variant',
  sValidator(
    'param',
    z.object({ 'kube-version': z.string(), variant: z.enum(['standard', 'nvidia']) }),
  ),
  (c) => { throw new Error('Not implemented') },
)
