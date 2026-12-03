import { Elysia, t } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  InternalServerExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ThrottlingExceptionSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { ArchiveRuleModel } from './model'

export const archiveRule = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    InternalServerException: InternalServerExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .put('/archive-rule', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ArchiveRuleModel.ApplyArchiveRuleHeaders,
    body: ArchiveRuleModel.ApplyArchiveRuleBody,
    response: {
      200: t.Void(),
      480: 'ResourceNotFoundException',
      481: 'ValidationException',
      482: 'InternalServerException',
      483: 'ThrottlingException',
      484: 'AccessDeniedException',
    },
    detail: {
      tags: [],
      description:
        'Retroactively applies the archive rule to existing findings that meet the archive rule criteria.',
      operationId: 'ApplyArchiveRule',
    },
  })
