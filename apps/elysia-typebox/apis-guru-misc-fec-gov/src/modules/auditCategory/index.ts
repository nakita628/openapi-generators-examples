import { Elysia } from 'elysia'
import {
  AuditCategorySchema,
  AuditCategoryPageSchema,
  AuditCategoryRelationSchema,
  OffsetInfoSchema,
} from '../../components/schemas'
import { AuditCategoryModel } from './model'

export const auditCategory = new Elysia()
  .model({
    AuditCategory: AuditCategorySchema,
    AuditCategoryPage: AuditCategoryPageSchema,
    AuditCategoryRelation: AuditCategoryRelationSchema,
    OffsetInfo: OffsetInfoSchema,
  })
  .get('/audit-category', ({ query }) => { throw new Error('Not implemented') }, {
    query: AuditCategoryModel.getAuditCategoryQuery,
    response: { default: 'AuditCategoryPage' },
    detail: {
      tags: ['audit'],
      description:
        '\nThis lists the options for the categories and subcategories available in the /audit-search/ endpoint.\n',
      operationId: 'getAuditCategory',
    },
  })
