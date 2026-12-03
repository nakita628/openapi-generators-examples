import { Elysia } from 'elysia'
import {
  AcceptLanguageSchema,
  CopyProductStatusSchema,
  DescribeCopyProductStatusInputSchema,
  DescribeCopyProductStatusOutputSchema,
  IdSchema,
  ResourceNotFoundExceptionSchema,
  StatusDetailSchema,
} from '../../components/schemas'
import { XAmzTargetAws242servicecatalogserviceDescribecopyproductstatusModel } from './model'

export const xAmzTargetAws242servicecatalogserviceDescribecopyproductstatus = new Elysia()
  .model({
    AcceptLanguage: AcceptLanguageSchema,
    CopyProductStatus: CopyProductStatusSchema,
    DescribeCopyProductStatusInput: DescribeCopyProductStatusInputSchema,
    DescribeCopyProductStatusOutput: DescribeCopyProductStatusOutputSchema,
    Id: IdSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    StatusDetail: StatusDetailSchema,
  })
  .post(
    '/#X-Amz-Target=AWS242ServiceCatalogService.DescribeCopyProductStatus',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAws242servicecatalogserviceDescribecopyproductstatusModel.DescribeCopyProductStatusHeaders,
      body: 'DescribeCopyProductStatusInput',
      response: { 200: 'DescribeCopyProductStatusOutput', 480: 'ResourceNotFoundException' },
      detail: {
        tags: [],
        description: 'Gets the status of the specified copy product operation.',
        operationId: 'DescribeCopyProductStatus',
      },
    },
  )
