import { Elysia, t } from 'elysia'
import {
  ArnSchema,
  DeleteWhatIfAnalysisRequestSchema,
  InvalidInputExceptionSchema,
  ResourceInUseExceptionSchema,
  ResourceNotFoundExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonforecastDeletewhatifanalysisModel } from './model'

export const xAmzTargetAmazonforecastDeletewhatifanalysis = new Elysia()
  .model({
    Arn: ArnSchema,
    DeleteWhatIfAnalysisRequest: DeleteWhatIfAnalysisRequestSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    ResourceInUseException: ResourceInUseExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
  })
  .post('/#X-Amz-Target=AmazonForecast.DeleteWhatIfAnalysis', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAmazonforecastDeletewhatifanalysisModel.DeleteWhatIfAnalysisHeaders,
    body: 'DeleteWhatIfAnalysisRequest',
    response: {
      200: t.Void(),
      480: 'InvalidInputException',
      481: 'ResourceNotFoundException',
      482: 'ResourceInUseException',
    },
    detail: {
      tags: [],
      description:
        "<p>Deletes a what-if analysis created using the <a>CreateWhatIfAnalysis</a> operation. You can delete only what-if analyses that have a status of <code>ACTIVE</code> or <code>CREATE_FAILED</code>. To get the status, use the <a>DescribeWhatIfAnalysis</a> operation. </p> <p>You can't delete a what-if analysis while any of its forecasts are being exported.</p>",
      operationId: 'DeleteWhatIfAnalysis',
    },
  })
