import { Elysia } from 'elysia'
import {
  AcceptLanguageSchema,
  AccountIdSchema,
  ConstraintDescriptionSchema,
  ConstraintDetailSchema,
  ConstraintParametersSchema,
  ConstraintTypeSchema,
  CreateConstraintInputSchema,
  CreateConstraintOutputSchema,
  DuplicateResourceExceptionSchema,
  IdSchema,
  IdempotencyTokenSchema,
  InvalidParametersExceptionSchema,
  LimitExceededExceptionSchema,
  ResourceNotFoundExceptionSchema,
  StatusSchema,
} from '../../components/schemas'
import { XAmzTargetAws242servicecatalogserviceCreateconstraintModel } from './model'

export const xAmzTargetAws242servicecatalogserviceCreateconstraint = new Elysia()
  .model({
    AcceptLanguage: AcceptLanguageSchema,
    AccountId: AccountIdSchema,
    ConstraintDescription: ConstraintDescriptionSchema,
    ConstraintDetail: ConstraintDetailSchema,
    ConstraintParameters: ConstraintParametersSchema,
    ConstraintType: ConstraintTypeSchema,
    CreateConstraintInput: CreateConstraintInputSchema,
    CreateConstraintOutput: CreateConstraintOutputSchema,
    DuplicateResourceException: DuplicateResourceExceptionSchema,
    Id: IdSchema,
    IdempotencyToken: IdempotencyTokenSchema,
    InvalidParametersException: InvalidParametersExceptionSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    Status: StatusSchema,
  })
  .post('/#X-Amz-Target=AWS242ServiceCatalogService.CreateConstraint', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAws242servicecatalogserviceCreateconstraintModel.CreateConstraintHeaders,
    body: 'CreateConstraintInput',
    response: {
      200: 'CreateConstraintOutput',
      480: 'ResourceNotFoundException',
      481: 'InvalidParametersException',
      482: 'LimitExceededException',
      483: 'DuplicateResourceException',
    },
    detail: {
      tags: [],
      description:
        '<p>Creates a constraint.</p> <p>A delegated admin is authorized to invoke this command.</p>',
      operationId: 'CreateConstraint',
    },
  })
