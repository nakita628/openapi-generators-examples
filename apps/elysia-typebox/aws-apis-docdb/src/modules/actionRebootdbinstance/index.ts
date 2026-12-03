import { Elysia, t } from 'elysia'
import { ActionRebootdbinstanceModel } from './model'

export const actionRebootdbinstance = new Elysia()
  .get('/#Action=RebootDBInstance', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionRebootdbinstanceModel.GET_RebootDBInstanceQuery,
    headers: ActionRebootdbinstanceModel.GET_RebootDBInstanceHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>You might need to reboot your instance, usually for maintenance reasons. For example, if you make certain changes, or if you change the cluster parameter group that is associated with the instance, you must reboot the instance for the changes to take effect. </p> <p>Rebooting an instance restarts the database engine service. Rebooting an instance results in a momentary outage, during which the instance status is set to <i>rebooting</i>. </p>',
      operationId: 'GET_RebootDBInstance',
    },
  })
  .post('/#Action=RebootDBInstance', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionRebootdbinstanceModel.POST_RebootDBInstanceQuery,
    headers: ActionRebootdbinstanceModel.POST_RebootDBInstanceHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>You might need to reboot your instance, usually for maintenance reasons. For example, if you make certain changes, or if you change the cluster parameter group that is associated with the instance, you must reboot the instance for the changes to take effect. </p> <p>Rebooting an instance restarts the database engine service. Rebooting an instance results in a momentary outage, during which the instance status is set to <i>rebooting</i>. </p>',
      operationId: 'POST_RebootDBInstance',
    },
  })
