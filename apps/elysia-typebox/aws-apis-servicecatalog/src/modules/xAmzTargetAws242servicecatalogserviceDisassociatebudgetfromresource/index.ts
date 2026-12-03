import { Elysia } from 'elysia'
import {
  BudgetNameSchema,
  DisassociateBudgetFromResourceInputSchema,
  DisassociateBudgetFromResourceOutputSchema,
  IdSchema,
  ResourceNotFoundExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAws242servicecatalogserviceDisassociatebudgetfromresourceModel } from './model'

export const xAmzTargetAws242servicecatalogserviceDisassociatebudgetfromresource = new Elysia()
  .model({
    BudgetName: BudgetNameSchema,
    DisassociateBudgetFromResourceInput: DisassociateBudgetFromResourceInputSchema,
    DisassociateBudgetFromResourceOutput: DisassociateBudgetFromResourceOutputSchema,
    Id: IdSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=AWS242ServiceCatalogService.DisassociateBudgetFromResource',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAws242servicecatalogserviceDisassociatebudgetfromresourceModel.DisassociateBudgetFromResourceHeaders,
      body: 'DisassociateBudgetFromResourceInput',
      response: { 200: 'DisassociateBudgetFromResourceOutput', 480: 'ResourceNotFoundException' },
      detail: {
        tags: [],
        description: 'Disassociates the specified budget from the specified resource.',
        operationId: 'DisassociateBudgetFromResource',
      },
    },
  )
