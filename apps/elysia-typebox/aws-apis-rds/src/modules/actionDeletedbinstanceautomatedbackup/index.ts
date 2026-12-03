import { Elysia, t } from 'elysia'
import { ActionDeletedbinstanceautomatedbackupModel } from './model'

export const actionDeletedbinstanceautomatedbackup = new Elysia()
  .get('/#Action=DeleteDBInstanceAutomatedBackup', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeletedbinstanceautomatedbackupModel.GET_DeleteDBInstanceAutomatedBackupQuery,
    headers: ActionDeletedbinstanceautomatedbackupModel.GET_DeleteDBInstanceAutomatedBackupHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        'Deletes automated backups using the <code>DbiResourceId</code> value of the source DB instance or the Amazon Resource Name (ARN) of the automated backups.',
      operationId: 'GET_DeleteDBInstanceAutomatedBackup',
    },
  })
  .post('/#Action=DeleteDBInstanceAutomatedBackup', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeletedbinstanceautomatedbackupModel.POST_DeleteDBInstanceAutomatedBackupQuery,
    headers: ActionDeletedbinstanceautomatedbackupModel.POST_DeleteDBInstanceAutomatedBackupHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        'Deletes automated backups using the <code>DbiResourceId</code> value of the source DB instance or the Amazon Resource Name (ARN) of the automated backups.',
      operationId: 'POST_DeleteDBInstanceAutomatedBackup',
    },
  })
