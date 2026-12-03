import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const sksTemplateHandler = new Hono().get(
  '/sks-template/:kube-version/:variant',
  sValidator('param', type({ 'kube-version': 'string', variant: "'standard' | 'nvidia'" })),
  (c) => { throw new Error('Not implemented') },
)
