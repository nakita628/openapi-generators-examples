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
        '<p>You might need to reboot your DB instance, usually for maintenance reasons. For example, if you make certain modifications, or if you change the DB parameter group associated with the DB instance, you must reboot the instance for the changes to take effect.</p> <p>Rebooting a DB instance restarts the database engine service. Rebooting a DB instance results in a momentary outage, during which the DB instance status is set to rebooting.</p>',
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
        '<p>You might need to reboot your DB instance, usually for maintenance reasons. For example, if you make certain modifications, or if you change the DB parameter group associated with the DB instance, you must reboot the instance for the changes to take effect.</p> <p>Rebooting a DB instance restarts the database engine service. Rebooting a DB instance results in a momentary outage, during which the DB instance status is set to rebooting.</p>',
      operationId: 'POST_RebootDBInstance',
    },
  })
