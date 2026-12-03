import { Elysia } from 'elysia'
import {
  AcceptLanguageSchema,
  AddTagsSchema,
  CreatePortfolioInputSchema,
  CreatePortfolioOutputSchema,
  CreationTimeSchema,
  IdSchema,
  IdempotencyTokenSchema,
  InvalidParametersExceptionSchema,
  LimitExceededExceptionSchema,
  PortfolioDescriptionSchema,
  PortfolioDetailSchema,
  PortfolioDisplayNameSchema,
  ProviderNameSchema,
  ResourceARNSchema,
  TagSchema,
  TagKeySchema,
  TagOptionNotMigratedExceptionSchema,
  TagValueSchema,
  TagsSchema,
} from '../../components/schemas'
import { XAmzTargetAws242servicecatalogserviceCreateportfolioModel } from './model'

export const xAmzTargetAws242servicecatalogserviceCreateportfolio = new Elysia()
  .model({
    AcceptLanguage: AcceptLanguageSchema,
    AddTags: AddTagsSchema,
    CreatePortfolioInput: CreatePortfolioInputSchema,
    CreatePortfolioOutput: CreatePortfolioOutputSchema,
    CreationTime: CreationTimeSchema,
    Id: IdSchema,
    IdempotencyToken: IdempotencyTokenSchema,
    InvalidParametersException: InvalidParametersExceptionSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    PortfolioDescription: PortfolioDescriptionSchema,
    PortfolioDetail: PortfolioDetailSchema,
    PortfolioDisplayName: PortfolioDisplayNameSchema,
    ProviderName: ProviderNameSchema,
    ResourceARN: ResourceARNSchema,
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagOptionNotMigratedException: TagOptionNotMigratedExceptionSchema,
    TagValue: TagValueSchema,
    Tags: TagsSchema,
  })
  .post('/#X-Amz-Target=AWS242ServiceCatalogService.CreatePortfolio', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAws242servicecatalogserviceCreateportfolioModel.CreatePortfolioHeaders,
    body: 'CreatePortfolioInput',
    response: {
      200: 'CreatePortfolioOutput',
      480: 'InvalidParametersException',
      481: 'LimitExceededException',
      482: 'TagOptionNotMigratedException',
    },
    detail: {
      tags: [],
      description:
        '<p>Creates a portfolio.</p> <p>A delegated admin is authorized to invoke this command.</p>',
      operationId: 'CreatePortfolio',
    },
  })
