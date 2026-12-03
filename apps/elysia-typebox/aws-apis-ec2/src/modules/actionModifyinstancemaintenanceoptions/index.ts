import { Elysia, t } from 'elysia'
import { ActionModifyinstancemaintenanceoptionsModel } from './model'

export const actionModifyinstancemaintenanceoptions = new Elysia()
  .get('/#Action=ModifyInstanceMaintenanceOptions', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionModifyinstancemaintenanceoptionsModel.GET_ModifyInstanceMaintenanceOptionsQuery,
    headers:
      ActionModifyinstancemaintenanceoptionsModel.GET_ModifyInstanceMaintenanceOptionsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Modifies the recovery behavior of your instance to disable simplified automatic recovery or set the recovery behavior to default. The default configuration will not enable simplified automatic recovery for an unsupported instance type. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-instance-recover.html#instance-configuration-recovery">Simplified automatic recovery</a>.',
      operationId: 'GET_ModifyInstanceMaintenanceOptions',
    },
  })
  .post('/#Action=ModifyInstanceMaintenanceOptions', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionModifyinstancemaintenanceoptionsModel.POST_ModifyInstanceMaintenanceOptionsQuery,
    headers:
      ActionModifyinstancemaintenanceoptionsModel.POST_ModifyInstanceMaintenanceOptionsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Modifies the recovery behavior of your instance to disable simplified automatic recovery or set the recovery behavior to default. The default configuration will not enable simplified automatic recovery for an unsupported instance type. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-instance-recover.html#instance-configuration-recovery">Simplified automatic recovery</a>.',
      operationId: 'POST_ModifyInstanceMaintenanceOptions',
    },
  })
