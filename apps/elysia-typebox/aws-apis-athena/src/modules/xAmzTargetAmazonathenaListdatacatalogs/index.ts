import { Elysia } from 'elysia'
import {
  CatalogNameStringSchema,
  DataCatalogSummarySchema,
  DataCatalogSummaryListSchema,
  DataCatalogTypeSchema,
  InternalServerExceptionSchema,
  InvalidRequestExceptionSchema,
  ListDataCatalogsInputSchema,
  ListDataCatalogsOutputSchema,
  MaxDataCatalogsCountSchema,
  TokenSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonathenaListdatacatalogsModel } from './model'

export const xAmzTargetAmazonathenaListdatacatalogs = new Elysia()
  .model({
    CatalogNameString: CatalogNameStringSchema,
    DataCatalogSummary: DataCatalogSummarySchema,
    DataCatalogSummaryList: DataCatalogSummaryListSchema,
    DataCatalogType: DataCatalogTypeSchema,
    InternalServerException: InternalServerExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ListDataCatalogsInput: ListDataCatalogsInputSchema,
    ListDataCatalogsOutput: ListDataCatalogsOutputSchema,
    MaxDataCatalogsCount: MaxDataCatalogsCountSchema,
    Token: TokenSchema,
  })
  .post('/#X-Amz-Target=AmazonAthena.ListDataCatalogs', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetAmazonathenaListdatacatalogsModel.ListDataCatalogsQuery,
    headers: XAmzTargetAmazonathenaListdatacatalogsModel.ListDataCatalogsHeaders,
    body: 'ListDataCatalogsInput',
    response: {
      200: 'ListDataCatalogsOutput',
      480: 'InternalServerException',
      481: 'InvalidRequestException',
    },
    detail: {
      tags: [],
      description:
        '<p>Lists the data catalogs in the current Amazon Web Services account.</p> <note> <p>In the Athena console, data catalogs are listed as "data sources" on the <b>Data sources</b> page under the <b>Data source name</b> column.</p> </note>',
      operationId: 'ListDataCatalogs',
    },
  })
