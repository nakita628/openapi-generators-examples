import { Elysia } from 'elysia'
import {
  AuditPrimaryCategorySchema,
  AuditPrimaryCategoryPageSchema,
  OffsetInfoSchema,
} from '../../components/schemas'
import { AuditPrimaryCategoryModel } from './model'

export const auditPrimaryCategory = new Elysia()
  .model({
    AuditPrimaryCategory: AuditPrimaryCategorySchema,
    AuditPrimaryCategoryPage: AuditPrimaryCategoryPageSchema,
    OffsetInfo: OffsetInfoSchema,
  })
  .get('/audit-primary-category', ({ query }) => { throw new Error('Not implemented') }, {
    query: AuditPrimaryCategoryModel.getAuditPrimaryCategoryQuery,
    response: { default: 'AuditPrimaryCategoryPage' },
    detail: {
      tags: ['audit'],
      description:
        '\nThis lists the options for the primary categories available in the /audit-search/ endpoint.\n',
      operationId: 'getAuditPrimaryCategory',
    },
  })
