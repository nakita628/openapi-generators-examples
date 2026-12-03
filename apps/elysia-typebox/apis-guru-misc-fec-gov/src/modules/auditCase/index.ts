import { Elysia } from 'elysia'
import {
  AuditCaseSchema,
  AuditCaseCategoryRelationSchema,
  AuditCasePageSchema,
  AuditCaseSubCategorySchema,
  OffsetInfoSchema,
} from '../../components/schemas'
import { AuditCaseModel } from './model'

export const auditCase = new Elysia()
  .model({
    AuditCase: AuditCaseSchema,
    AuditCaseCategoryRelation: AuditCaseCategoryRelationSchema,
    AuditCasePage: AuditCasePageSchema,
    AuditCaseSubCategory: AuditCaseSubCategorySchema,
    OffsetInfo: OffsetInfoSchema,
  })
  .get('/audit-case', ({ query }) => { throw new Error('Not implemented') }, {
    query: AuditCaseModel.getAuditCaseQuery,
    response: { default: 'AuditCasePage' },
    detail: {
      tags: ['audit'],
      description:
        '\nThis endpoint contains Final Audit Reports approved by the Commission since inception.\nThe search can be based on information about the audited committee (Name, FEC ID Number, Type, \nElection Cycle) or the issues covered in the report.\n',
      operationId: 'getAuditCase',
    },
  })
