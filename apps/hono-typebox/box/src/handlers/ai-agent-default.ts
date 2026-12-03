import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const aiAgentDefaultHandler = new Hono().get(
  '/ai_agent_default',
  tbValidator(
    'query',
    Type.Object({
      mode: Type.Union([
        Type.Literal('ask'),
        Type.Literal('text_gen'),
        Type.Literal('extract'),
        Type.Literal('extract_structured'),
      ]),
      language: Type.Optional(Type.String()),
      model: Type.Optional(Type.String()),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
