import { Elysia } from 'elysia'
import {
  InvalidParametersExceptionSchema,
  ListTagOptionsFiltersSchema,
  ListTagOptionsInputSchema,
  ListTagOptionsOutputSchema,
  OwnerSchema,
  PageSizeSchema,
  PageTokenSchema,
  TagOptionActiveSchema,
  TagOptionDetailSchema,
  TagOptionDetailsSchema,
  TagOptionIdSchema,
  TagOptionKeySchema,
  TagOptionNotMigratedExceptionSchema,
  TagOptionValueSchema,
} from '../../components/schemas'
import { XAmzTargetAws242servicecatalogserviceListtagoptionsModel } from './model'

export const xAmzTargetAws242servicecatalogserviceListtagoptions = new Elysia()
  .model({
    InvalidParametersException: InvalidParametersExceptionSchema,
    ListTagOptionsFilters: ListTagOptionsFiltersSchema,
    ListTagOptionsInput: ListTagOptionsInputSchema,
    ListTagOptionsOutput: ListTagOptionsOutputSchema,
    Owner: OwnerSchema,
    PageSize: PageSizeSchema,
    PageToken: PageTokenSchema,
    TagOptionActive: TagOptionActiveSchema,
    TagOptionDetail: TagOptionDetailSchema,
    TagOptionDetails: TagOptionDetailsSchema,
    TagOptionId: TagOptionIdSchema,
    TagOptionKey: TagOptionKeySchema,
    TagOptionNotMigratedException: TagOptionNotMigratedExceptionSchema,
    TagOptionValue: TagOptionValueSchema,
  })
  .post(
    '/#X-Amz-Target=AWS242ServiceCatalogService.ListTagOptions',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query: XAmzTargetAws242servicecatalogserviceListtagoptionsModel.ListTagOptionsQuery,
      headers: XAmzTargetAws242servicecatalogserviceListtagoptionsModel.ListTagOptionsHeaders,
      body: 'ListTagOptionsInput',
      response: {
        200: 'ListTagOptionsOutput',
        480: 'TagOptionNotMigratedException',
        481: 'InvalidParametersException',
      },
      detail: {
        tags: [],
        description: 'Lists the specified TagOptions or all TagOptions.',
        operationId: 'ListTagOptions',
      },
    },
  )
