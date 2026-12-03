import { Elysia } from 'elysia'
import {
  AcceptLanguageSchema,
  AddTagsSchema,
  CreationTimeSchema,
  IdSchema,
  InvalidParametersExceptionSchema,
  LimitExceededExceptionSchema,
  PortfolioDescriptionSchema,
  PortfolioDetailSchema,
  PortfolioDisplayNameSchema,
  ProviderNameSchema,
  ResourceARNSchema,
  ResourceNotFoundExceptionSchema,
  TagSchema,
  TagKeySchema,
  TagKeysSchema,
  TagOptionNotMigratedExceptionSchema,
  TagValueSchema,
  TagsSchema,
  UpdatePortfolioInputSchema,
  UpdatePortfolioOutputSchema,
} from '../../components/schemas'
import { XAmzTargetAws242servicecatalogserviceUpdateportfolioModel } from './model'

export const xAmzTargetAws242servicecatalogserviceUpdateportfolio = new Elysia()
  .model({
    AcceptLanguage: AcceptLanguageSchema,
    AddTags: AddTagsSchema,
    CreationTime: CreationTimeSchema,
    Id: IdSchema,
    InvalidParametersException: InvalidParametersExceptionSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    PortfolioDescription: PortfolioDescriptionSchema,
    PortfolioDetail: PortfolioDetailSchema,
    PortfolioDisplayName: PortfolioDisplayNameSchema,
    ProviderName: ProviderNameSchema,
    ResourceARN: ResourceARNSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagKeys: TagKeysSchema,
    TagOptionNotMigratedException: TagOptionNotMigratedExceptionSchema,
    TagValue: TagValueSchema,
    Tags: TagsSchema,
    UpdatePortfolioInput: UpdatePortfolioInputSchema,
    UpdatePortfolioOutput: UpdatePortfolioOutputSchema,
  })
  .post('/#X-Amz-Target=AWS242ServiceCatalogService.UpdatePortfolio', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAws242servicecatalogserviceUpdateportfolioModel.UpdatePortfolioHeaders,
    body: 'UpdatePortfolioInput',
    response: {
      200: 'UpdatePortfolioOutput',
      480: 'InvalidParametersException',
      481: 'ResourceNotFoundException',
      482: 'LimitExceededException',
      483: 'TagOptionNotMigratedException',
    },
    detail: {
      tags: [],
      description:
        '<p>Updates the specified portfolio.</p> <p>You cannot update a product that was shared with you.</p>',
      operationId: 'UpdatePortfolio',
    },
  })
