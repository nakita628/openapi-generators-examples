import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const genomeHandler = new Hono().get(
  '/genome/features/within/:build/:reference/:begin/:end',
  tbValidator(
    'param',
    Type.Object({
      build: Type.String(),
      reference: Type.String(),
      begin: Type.String(),
      end: Type.String(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
