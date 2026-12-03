import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { ListSqlInjectionMatchSetsRequestSchema } from '../components'

export const xAmzTargetAwswafRegional20161128ListSqlInjectionMatchSetsHandler = new Hono().post(
  '/#X-Amz-Target=AWSWAF_Regional_20161128.ListSqlInjectionMatchSets',
  tbValidator(
    'header',
    Type.Object({
      'x-amz-content-sha256': Type.Optional(Type.String()),
      'x-amz-date': Type.Optional(Type.String()),
      'x-amz-algorithm': Type.Optional(Type.String()),
      'x-amz-credential': Type.Optional(Type.String()),
      'x-amz-security-token': Type.Optional(Type.String()),
      'x-amz-signature': Type.Optional(Type.String()),
      'x-amz-signedheaders': Type.Optional(Type.String()),
      'x-amz-target': Type.Literal('AWSWAF_Regional_20161128.ListSqlInjectionMatchSets'),
    }),
  ),
  tbValidator('json', ListSqlInjectionMatchSetsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
