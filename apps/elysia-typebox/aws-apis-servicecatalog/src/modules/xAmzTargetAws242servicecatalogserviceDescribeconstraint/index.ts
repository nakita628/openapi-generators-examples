import { Elysia } from 'elysia'
import {
  AcceptLanguageSchema,
  AccountIdSchema,
  ConstraintDescriptionSchema,
  ConstraintDetailSchema,
  ConstraintParametersSchema,
  ConstraintTypeSchema,
  DescribeConstraintInputSchema,
  DescribeConstraintOutputSchema,
  IdSchema,
  ResourceNotFoundExceptionSchema,
  StatusSchema,
} from '../../components/schemas'
import { XAmzTargetAws242servicecatalogserviceDescribeconstraintModel } from './model'

export const xAmzTargetAws242servicecatalogserviceDescribeconstraint = new Elysia()
  .model({
    AcceptLanguage: AcceptLanguageSchema,
    AccountId: AccountIdSchema,
    ConstraintDescription: ConstraintDescriptionSchema,
    ConstraintDetail: ConstraintDetailSchema,
    ConstraintParameters: ConstraintParametersSchema,
    ConstraintType: ConstraintTypeSchema,
    DescribeConstraintInput: DescribeConstraintInputSchema,
    DescribeConstraintOutput: DescribeConstraintOutputSchema,
    Id: IdSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    Status: StatusSchema,
  })
  .post(
    '/#X-Amz-Target=AWS242ServiceCatalogService.DescribeConstraint',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAws242servicecatalogserviceDescribeconstraintModel.DescribeConstraintHeaders,
      body: 'DescribeConstraintInput',
      response: { 200: 'DescribeConstraintOutput', 480: 'ResourceNotFoundException' },
      detail: {
        tags: [],
        description: 'Gets information about the specified constraint.',
        operationId: 'DescribeConstraint',
      },
    },
  )
