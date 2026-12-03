import { Elysia } from 'elysia'
import {
  AcceptLanguageSchema,
  ConstraintDescriptionSchema,
  ConstraintSummariesSchema,
  ConstraintSummarySchema,
  ConstraintTypeSchema,
  IdSchema,
  InvalidParametersExceptionSchema,
  LaunchPathSummariesSchema,
  LaunchPathSummarySchema,
  ListLaunchPathsInputSchema,
  ListLaunchPathsOutputSchema,
  PageSizeSchema,
  PageTokenSchema,
  PortfolioNameSchema,
  ResourceNotFoundExceptionSchema,
  TagSchema,
  TagKeySchema,
  TagValueSchema,
  TagsSchema,
} from '../../components/schemas'
import { XAmzTargetAws242servicecatalogserviceListlaunchpathsModel } from './model'

export const xAmzTargetAws242servicecatalogserviceListlaunchpaths = new Elysia()
  .model({
    AcceptLanguage: AcceptLanguageSchema,
    ConstraintDescription: ConstraintDescriptionSchema,
    ConstraintSummaries: ConstraintSummariesSchema,
    ConstraintSummary: ConstraintSummarySchema,
    ConstraintType: ConstraintTypeSchema,
    Id: IdSchema,
    InvalidParametersException: InvalidParametersExceptionSchema,
    LaunchPathSummaries: LaunchPathSummariesSchema,
    LaunchPathSummary: LaunchPathSummarySchema,
    ListLaunchPathsInput: ListLaunchPathsInputSchema,
    ListLaunchPathsOutput: ListLaunchPathsOutputSchema,
    PageSize: PageSizeSchema,
    PageToken: PageTokenSchema,
    PortfolioName: PortfolioNameSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagValue: TagValueSchema,
    Tags: TagsSchema,
  })
  .post(
    '/#X-Amz-Target=AWS242ServiceCatalogService.ListLaunchPaths',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query: XAmzTargetAws242servicecatalogserviceListlaunchpathsModel.ListLaunchPathsQuery,
      headers: XAmzTargetAws242servicecatalogserviceListlaunchpathsModel.ListLaunchPathsHeaders,
      body: 'ListLaunchPathsInput',
      response: {
        200: 'ListLaunchPathsOutput',
        480: 'InvalidParametersException',
        481: 'ResourceNotFoundException',
      },
      detail: {
        tags: [],
        description:
          '<p> Lists the paths to the specified product. A path describes how the user gets access to a specified product and is necessary when provisioning a product. A path also determines the constraints that are put on a product. A path is dependent on a specific product, porfolio, and principal. </p> <note> <p> When provisioning a product that\'s been added to a portfolio, you must grant your user, group, or role access to the portfolio. For more information, see <a href="https://docs.aws.amazon.com/servicecatalog/latest/adminguide/catalogs_portfolios_users.html">Granting users access</a> in the <i>Service Catalog User Guide</i>. </p> </note>',
        operationId: 'ListLaunchPaths',
      },
    },
  )
