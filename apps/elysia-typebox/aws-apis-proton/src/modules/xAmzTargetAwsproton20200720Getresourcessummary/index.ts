import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  CountsSummarySchema,
  GetResourcesSummaryInputSchema,
  GetResourcesSummaryOutputSchema,
  IntegerSchema,
  InternalServerExceptionSchema,
  ResourceCountsSummarySchema,
  ThrottlingExceptionSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwsproton20200720GetresourcessummaryModel } from './model'

export const xAmzTargetAwsproton20200720Getresourcessummary = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    CountsSummary: CountsSummarySchema,
    GetResourcesSummaryInput: GetResourcesSummaryInputSchema,
    GetResourcesSummaryOutput: GetResourcesSummaryOutputSchema,
    Integer: IntegerSchema,
    InternalServerException: InternalServerExceptionSchema,
    ResourceCountsSummary: ResourceCountsSummarySchema,
    ThrottlingException: ThrottlingExceptionSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=AwsProton20200720.GetResourcesSummary', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwsproton20200720GetresourcessummaryModel.GetResourcesSummaryHeaders,
    body: 'GetResourcesSummaryInput',
    response: {
      200: 'GetResourcesSummaryOutput',
      480: 'ValidationException',
      481: 'AccessDeniedException',
      482: 'ThrottlingException',
      483: 'InternalServerException',
    },
    detail: {
      tags: [],
      description:
        '<p>Get counts of Proton resources.</p> <p>For infrastructure-provisioning resources (environments, services, service instances, pipelines), the action returns staleness counts. A resource is stale when it\'s behind the recommended version of the Proton template that it uses and it needs an update to become current.</p> <p>The action returns staleness counts (counts of resources that are up-to-date, behind a template major version, or behind a template minor version), the total number of resources, and the number of resources that are in a failed state, grouped by resource type. Components, environments, and service templates return less information - see the <code>components</code>, <code>environments</code>, and <code>serviceTemplates</code> field descriptions.</p> <p>For context, the action also returns the total number of each type of Proton template in the Amazon Web Services account.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/proton/latest/userguide/monitoring-dashboard.html">Proton dashboard</a> in the <i>Proton User Guide</i>.</p>',
      operationId: 'GetResourcesSummary',
    },
  })
