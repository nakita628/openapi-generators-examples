import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const sksTemplateHandler = new Hono().get(
  '/sks-template/:kube-version/:variant',
  tbValidator(
    'param',
    Type.Object({
      'kube-version': Type.String(),
      variant: Type.Union([Type.Literal('standard'), Type.Literal('nvidia')]),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
