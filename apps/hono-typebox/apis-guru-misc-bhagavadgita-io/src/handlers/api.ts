import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const apiHandler = new Hono()
  .get(
    '/api/v1/chapters',
    tbValidator(
      'query',
      Type.Object({ access_token: Type.String(), language: Type.Optional(Type.Literal('hi')) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/chapters/:chapter_number',
    tbValidator(
      'param',
      Type.Object({
        chapter_number: Type.Optional(
          Type.Union([Type.Literal(1), Type.Literal(2), Type.Literal(3)], { default: 1 }),
        ),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({ access_token: Type.String(), language: Type.Optional(Type.Literal('hi')) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/chapters/:chapter_number/verses',
    tbValidator(
      'param',
      Type.Object({
        chapter_number: Type.Optional(
          Type.Union([Type.Literal(1), Type.Literal(2), Type.Literal(3)], { default: 1 }),
        ),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({ access_token: Type.String(), language: Type.Optional(Type.Literal('hi')) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/chapters/:chapter_number/verses/:verse_number',
    tbValidator(
      'param',
      Type.Object({
        chapter_number: Type.Optional(
          Type.Union([Type.Literal(1), Type.Literal(2), Type.Literal(3)], { default: 1 }),
        ),
        verse_number: Type.Optional(
          Type.Union([Type.Literal(1), Type.Literal(2), Type.Literal(3)], { default: 1 }),
        ),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({ access_token: Type.String(), language: Type.Optional(Type.Literal('hi')) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/verses',
    tbValidator(
      'query',
      Type.Object({ access_token: Type.String(), language: Type.Optional(Type.Literal('hi')) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
