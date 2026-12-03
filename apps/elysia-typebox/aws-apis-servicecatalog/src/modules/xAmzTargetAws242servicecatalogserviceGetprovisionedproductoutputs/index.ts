import { Elysia } from 'elysia'
import {
  AcceptLanguageSchema,
  DescriptionSchema,
  GetProvisionedProductOutputsInputSchema,
  GetProvisionedProductOutputsOutputSchema,
  IdSchema,
  InvalidParametersExceptionSchema,
  OutputKeySchema,
  OutputKeysSchema,
  OutputValueSchema,
  PageSizeSchema,
  PageTokenSchema,
  ProvisionedProductNameSchema,
  RecordOutputSchema,
  RecordOutputsSchema,
  ResourceNotFoundExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAws242servicecatalogserviceGetprovisionedproductoutputsModel } from './model'

export const xAmzTargetAws242servicecatalogserviceGetprovisionedproductoutputs = new Elysia()
  .model({
    AcceptLanguage: AcceptLanguageSchema,
    Description: DescriptionSchema,
    GetProvisionedProductOutputsInput: GetProvisionedProductOutputsInputSchema,
    GetProvisionedProductOutputsOutput: GetProvisionedProductOutputsOutputSchema,
    Id: IdSchema,
    InvalidParametersException: InvalidParametersExceptionSchema,
    OutputKey: OutputKeySchema,
    OutputKeys: OutputKeysSchema,
    OutputValue: OutputValueSchema,
    PageSize: PageSizeSchema,
    PageToken: PageTokenSchema,
    ProvisionedProductName: ProvisionedProductNameSchema,
    RecordOutput: RecordOutputSchema,
    RecordOutputs: RecordOutputsSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=AWS242ServiceCatalogService.GetProvisionedProductOutputs',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query:
        XAmzTargetAws242servicecatalogserviceGetprovisionedproductoutputsModel.GetProvisionedProductOutputsQuery,
      headers:
        XAmzTargetAws242servicecatalogserviceGetprovisionedproductoutputsModel.GetProvisionedProductOutputsHeaders,
      body: 'GetProvisionedProductOutputsInput',
      response: {
        200: 'GetProvisionedProductOutputsOutput',
        480: 'InvalidParametersException',
        481: 'ResourceNotFoundException',
      },
      detail: {
        tags: [],
        description:
          'This API takes either a <code>ProvisonedProductId</code> or a <code>ProvisionedProductName</code>, along with a list of one or more output keys, and responds with the key/value pairs of those outputs.',
        operationId: 'GetProvisionedProductOutputs',
      },
    },
  )
