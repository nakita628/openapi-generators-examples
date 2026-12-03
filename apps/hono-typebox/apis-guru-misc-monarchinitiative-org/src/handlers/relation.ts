import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const relationHandler = new Hono()
  .get(
    '/relation/usage/',
    tbValidator(
      'query',
      Type.Object({
        subject_taxon: Type.Optional(Type.String()),
        evidence: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/relation/usage/between/:subject_category/:object_category',
    tbValidator(
      'param',
      Type.Object({ subject_category: Type.String(), object_category: Type.String() }),
    ),
    tbValidator(
      'query',
      Type.Object({
        subject_taxon: Type.Optional(Type.String()),
        evidence: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/relation/usage/pivot',
    tbValidator(
      'query',
      Type.Object({
        subject_taxon: Type.Optional(Type.String()),
        evidence: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/relation/usage/pivot/label',
    tbValidator(
      'query',
      Type.Object({
        subject_taxon: Type.Optional(Type.String()),
        evidence: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
