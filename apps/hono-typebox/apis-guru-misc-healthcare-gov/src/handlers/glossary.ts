import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const glossaryHandler = new Hono().get(
  '/glossary/:pageName:mediaTypeExtension',
  tbValidator(
    'param',
    Type.Object({ mediaTypeExtension: Type.Literal('.json'), pageName: Type.String() }),
  ),
  (c) => { throw new Error('Not implemented') },
)
