import { Elysia } from 'elysia'
import {
  InvalidParametersExceptionSchema,
  ListResourcesForTagOptionInputSchema,
  ListResourcesForTagOptionOutputSchema,
  PageSizeSchema,
  PageTokenSchema,
  ResourceDetailSchema,
  ResourceDetailARNSchema,
  ResourceDetailCreatedTimeSchema,
  ResourceDetailDescriptionSchema,
  ResourceDetailIdSchema,
  ResourceDetailNameSchema,
  ResourceDetailsSchema,
  ResourceNotFoundExceptionSchema,
  ResourceTypeSchema,
  TagOptionIdSchema,
  TagOptionNotMigratedExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAws242servicecatalogserviceListresourcesfortagoptionModel } from './model'

export const xAmzTargetAws242servicecatalogserviceListresourcesfortagoption = new Elysia()
  .model({
    InvalidParametersException: InvalidParametersExceptionSchema,
    ListResourcesForTagOptionInput: ListResourcesForTagOptionInputSchema,
    ListResourcesForTagOptionOutput: ListResourcesForTagOptionOutputSchema,
    PageSize: PageSizeSchema,
    PageToken: PageTokenSchema,
    ResourceDetail: ResourceDetailSchema,
    ResourceDetailARN: ResourceDetailARNSchema,
    ResourceDetailCreatedTime: ResourceDetailCreatedTimeSchema,
    ResourceDetailDescription: ResourceDetailDescriptionSchema,
    ResourceDetailId: ResourceDetailIdSchema,
    ResourceDetailName: ResourceDetailNameSchema,
    ResourceDetails: ResourceDetailsSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ResourceType: ResourceTypeSchema,
    TagOptionId: TagOptionIdSchema,
    TagOptionNotMigratedException: TagOptionNotMigratedExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=AWS242ServiceCatalogService.ListResourcesForTagOption',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query:
        XAmzTargetAws242servicecatalogserviceListresourcesfortagoptionModel.ListResourcesForTagOptionQuery,
      headers:
        XAmzTargetAws242servicecatalogserviceListresourcesfortagoptionModel.ListResourcesForTagOptionHeaders,
      body: 'ListResourcesForTagOptionInput',
      response: {
        200: 'ListResourcesForTagOptionOutput',
        480: 'TagOptionNotMigratedException',
        481: 'ResourceNotFoundException',
        482: 'InvalidParametersException',
      },
      detail: {
        tags: [],
        description: 'Lists the resources associated with the specified TagOption.',
        operationId: 'ListResourcesForTagOption',
      },
    },
  )
