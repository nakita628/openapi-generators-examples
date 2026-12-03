import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const metadataQueryIndicesHandler = new Hono().get(
  '/metadata_query_indices',
  tbValidator(
    'query',
    Type.Object({
      scope: Type.Union([Type.Literal('global'), Type.Literal('enterprise')]),
      template_key: Type.String(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
