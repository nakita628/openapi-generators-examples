import { Elysia } from 'elysia'
import {
  AssociateTagOptionWithResourceInputSchema,
  AssociateTagOptionWithResourceOutputSchema,
  DuplicateResourceExceptionSchema,
  InvalidParametersExceptionSchema,
  InvalidStateExceptionSchema,
  LimitExceededExceptionSchema,
  ResourceIdSchema,
  ResourceNotFoundExceptionSchema,
  TagOptionIdSchema,
  TagOptionNotMigratedExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAws242servicecatalogserviceAssociatetagoptionwithresourceModel } from './model'

export const xAmzTargetAws242servicecatalogserviceAssociatetagoptionwithresource = new Elysia()
  .model({
    AssociateTagOptionWithResourceInput: AssociateTagOptionWithResourceInputSchema,
    AssociateTagOptionWithResourceOutput: AssociateTagOptionWithResourceOutputSchema,
    DuplicateResourceException: DuplicateResourceExceptionSchema,
    InvalidParametersException: InvalidParametersExceptionSchema,
    InvalidStateException: InvalidStateExceptionSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    ResourceId: ResourceIdSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    TagOptionId: TagOptionIdSchema,
    TagOptionNotMigratedException: TagOptionNotMigratedExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=AWS242ServiceCatalogService.AssociateTagOptionWithResource',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAws242servicecatalogserviceAssociatetagoptionwithresourceModel.AssociateTagOptionWithResourceHeaders,
      body: 'AssociateTagOptionWithResourceInput',
      response: {
        200: 'AssociateTagOptionWithResourceOutput',
        480: 'TagOptionNotMigratedException',
        481: 'ResourceNotFoundException',
        482: 'InvalidParametersException',
        483: 'LimitExceededException',
        484: 'DuplicateResourceException',
        485: 'InvalidStateException',
      },
      detail: {
        tags: [],
        description: 'Associate the specified TagOption with the specified portfolio or product.',
        operationId: 'AssociateTagOptionWithResource',
      },
    },
  )
