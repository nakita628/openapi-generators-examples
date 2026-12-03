import { Elysia } from 'elysia'
import {
  InstanceNameSchema,
  InstanceNameListSchema,
  InvalidNextTokenExceptionSchema,
  InvalidRegistrationStatusExceptionSchema,
  InvalidTagFilterExceptionSchema,
  KeySchema,
  ListOnPremisesInstancesInputSchema,
  ListOnPremisesInstancesOutputSchema,
  NextTokenSchema,
  RegistrationStatusSchema,
  TagFilterSchema,
  TagFilterListSchema,
  TagFilterTypeSchema,
  ValueSchema,
} from '../../components/schemas'
import { XAmzTargetCodedeploy20141006ListonpremisesinstancesModel } from './model'

export const xAmzTargetCodedeploy20141006Listonpremisesinstances = new Elysia()
  .model({
    InstanceName: InstanceNameSchema,
    InstanceNameList: InstanceNameListSchema,
    InvalidNextTokenException: InvalidNextTokenExceptionSchema,
    InvalidRegistrationStatusException: InvalidRegistrationStatusExceptionSchema,
    InvalidTagFilterException: InvalidTagFilterExceptionSchema,
    Key: KeySchema,
    ListOnPremisesInstancesInput: ListOnPremisesInstancesInputSchema,
    ListOnPremisesInstancesOutput: ListOnPremisesInstancesOutputSchema,
    NextToken: NextTokenSchema,
    RegistrationStatus: RegistrationStatusSchema,
    TagFilter: TagFilterSchema,
    TagFilterList: TagFilterListSchema,
    TagFilterType: TagFilterTypeSchema,
    Value: ValueSchema,
  })
  .post('/#X-Amz-Target=CodeDeploy_20141006.ListOnPremisesInstances', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      XAmzTargetCodedeploy20141006ListonpremisesinstancesModel.ListOnPremisesInstancesHeaders,
    body: 'ListOnPremisesInstancesInput',
    response: {
      200: 'ListOnPremisesInstancesOutput',
      480: 'InvalidRegistrationStatusException',
      481: 'InvalidTagFilterException',
      482: 'InvalidNextTokenException',
    },
    detail: {
      tags: [],
      description:
        '<p>Gets a list of names for one or more on-premises instances.</p> <p>Unless otherwise specified, both registered and deregistered on-premises instance names are listed. To list only registered or deregistered on-premises instance names, use the registration status parameter.</p>',
      operationId: 'ListOnPremisesInstances',
    },
  })
