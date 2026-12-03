import { Elysia } from 'elysia'
import {
  AcceptLanguageSchema,
  DeleteServiceActionInputSchema,
  DeleteServiceActionOutputSchema,
  IdSchema,
  ResourceInUseExceptionSchema,
  ResourceNotFoundExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAws242servicecatalogserviceDeleteserviceactionModel } from './model'

export const xAmzTargetAws242servicecatalogserviceDeleteserviceaction = new Elysia()
  .model({
    AcceptLanguage: AcceptLanguageSchema,
    DeleteServiceActionInput: DeleteServiceActionInputSchema,
    DeleteServiceActionOutput: DeleteServiceActionOutputSchema,
    Id: IdSchema,
    ResourceInUseException: ResourceInUseExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=AWS242ServiceCatalogService.DeleteServiceAction',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAws242servicecatalogserviceDeleteserviceactionModel.DeleteServiceActionHeaders,
      body: 'DeleteServiceActionInput',
      response: {
        200: 'DeleteServiceActionOutput',
        480: 'ResourceNotFoundException',
        481: 'ResourceInUseException',
      },
      detail: {
        tags: [],
        description: 'Deletes a self-service action.',
        operationId: 'DeleteServiceAction',
      },
    },
  )
