import { Elysia, t } from 'elysia'
import { PartitionInstanceTypeSchema, UIntValueSchema } from '../../components/schemas'
import { ActionUpdatescalingparametersModel } from './model'

export const actionUpdatescalingparameters = new Elysia()
  .model({ PartitionInstanceType: PartitionInstanceTypeSchema, UIntValue: UIntValueSchema })
  .get('/#Action=UpdateScalingParameters', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionUpdatescalingparametersModel.GET_UpdateScalingParametersQuery,
    headers: ActionUpdatescalingparametersModel.GET_UpdateScalingParametersHeaders,
    response: {
      200: t.Void(),
      480: t.Void(),
      481: t.Void(),
      482: t.Void(),
      483: t.Void(),
      484: t.Void(),
      485: t.Void(),
    },
    detail: {
      tags: [],
      description:
        'Configures scaling parameters for a domain. A domain\'s scaling parameters specify the desired search instance type and replication count. Amazon CloudSearch will still automatically scale your domain based on the volume of data and traffic, but not below the desired instance type and replication count. If the Multi-AZ option is enabled, these values control the resources used per Availability Zone. For more information, see <a href="http://docs.aws.amazon.com/cloudsearch/latest/developerguide/configuring-scaling-options.html" target="_blank">Configuring Scaling Options</a> in the <i>Amazon CloudSearch Developer Guide</i>. ',
      operationId: 'GET_UpdateScalingParameters',
    },
  })
  .post('/#Action=UpdateScalingParameters', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionUpdatescalingparametersModel.POST_UpdateScalingParametersQuery,
    headers: ActionUpdatescalingparametersModel.POST_UpdateScalingParametersHeaders,
    response: {
      200: t.Void(),
      480: t.Void(),
      481: t.Void(),
      482: t.Void(),
      483: t.Void(),
      484: t.Void(),
      485: t.Void(),
    },
    detail: {
      tags: [],
      description:
        'Configures scaling parameters for a domain. A domain\'s scaling parameters specify the desired search instance type and replication count. Amazon CloudSearch will still automatically scale your domain based on the volume of data and traffic, but not below the desired instance type and replication count. If the Multi-AZ option is enabled, these values control the resources used per Availability Zone. For more information, see <a href="http://docs.aws.amazon.com/cloudsearch/latest/developerguide/configuring-scaling-options.html" target="_blank">Configuring Scaling Options</a> in the <i>Amazon CloudSearch Developer Guide</i>. ',
      operationId: 'POST_UpdateScalingParameters',
    },
  })
