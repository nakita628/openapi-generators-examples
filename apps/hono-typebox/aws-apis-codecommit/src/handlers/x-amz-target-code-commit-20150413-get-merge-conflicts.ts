import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { GetMergeConflictsInputSchema } from '../components'

export const xAmzTargetCodeCommit20150413GetMergeConflictsHandler = new Hono().post(
  '/#X-Amz-Target=CodeCommit_20150413.GetMergeConflicts',
  tbValidator(
    'query',
    Type.Object({
      maxConflictFiles: Type.Optional(Type.String()),
      nextToken: Type.Optional(Type.String()),
    }),
  ),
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
      'x-amz-target': Type.Literal('CodeCommit_20150413.GetMergeConflicts'),
    }),
  ),
  tbValidator('json', GetMergeConflictsInputSchema),
  (c) => { throw new Error('Not implemented') },
)
