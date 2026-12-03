import { Elysia } from 'elysia'
import {
  DisassociateTagOptionFromResourceInputSchema,
  DisassociateTagOptionFromResourceOutputSchema,
  ResourceIdSchema,
  ResourceNotFoundExceptionSchema,
  TagOptionIdSchema,
  TagOptionNotMigratedExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAws242servicecatalogserviceDisassociatetagoptionfromresourceModel } from './model'

export const xAmzTargetAws242servicecatalogserviceDisassociatetagoptionfromresource = new Elysia()
  .model({
    DisassociateTagOptionFromResourceInput: DisassociateTagOptionFromResourceInputSchema,
    DisassociateTagOptionFromResourceOutput: DisassociateTagOptionFromResourceOutputSchema,
    ResourceId: ResourceIdSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    TagOptionId: TagOptionIdSchema,
    TagOptionNotMigratedException: TagOptionNotMigratedExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=AWS242ServiceCatalogService.DisassociateTagOptionFromResource',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAws242servicecatalogserviceDisassociatetagoptionfromresourceModel.DisassociateTagOptionFromResourceHeaders,
      body: 'DisassociateTagOptionFromResourceInput',
      response: {
        200: 'DisassociateTagOptionFromResourceOutput',
        480: 'TagOptionNotMigratedException',
        481: 'ResourceNotFoundException',
      },
      detail: {
        tags: [],
        description: 'Disassociates the specified TagOption from the specified resource.',
        operationId: 'DisassociateTagOptionFromResource',
      },
    },
  )
