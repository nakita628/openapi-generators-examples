import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { ListAssociatedApprovalRuleTemplatesForRepositoryInputSchema } from '../components'

export const xAmzTargetCodeCommit20150413ListAssociatedApprovalRuleTemplatesForRepositoryHandler =
  new Hono().post(
    '/#X-Amz-Target=CodeCommit_20150413.ListAssociatedApprovalRuleTemplatesForRepository',
    tbValidator(
      'query',
      Type.Object({
        maxResults: Type.Optional(Type.String()),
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
        'x-amz-target': Type.Literal(
          'CodeCommit_20150413.ListAssociatedApprovalRuleTemplatesForRepository',
        ),
      }),
    ),
    tbValidator('json', ListAssociatedApprovalRuleTemplatesForRepositoryInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
