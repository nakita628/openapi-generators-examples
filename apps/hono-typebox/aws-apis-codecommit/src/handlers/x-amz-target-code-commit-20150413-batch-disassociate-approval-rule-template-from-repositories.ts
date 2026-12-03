import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { BatchDisassociateApprovalRuleTemplateFromRepositoriesInputSchema } from '../components'

export const xAmzTargetCodeCommit20150413BatchDisassociateApprovalRuleTemplateFromRepositoriesHandler =
  new Hono().post(
    '/#X-Amz-Target=CodeCommit_20150413.BatchDisassociateApprovalRuleTemplateFromRepositories',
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
          'CodeCommit_20150413.BatchDisassociateApprovalRuleTemplateFromRepositories',
        ),
      }),
    ),
    tbValidator('json', BatchDisassociateApprovalRuleTemplateFromRepositoriesInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
