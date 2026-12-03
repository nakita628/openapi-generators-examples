import { Elysia, t } from 'elysia'
import { ActionDeletedbclusterautomatedbackupModel } from './model'

export const actionDeletedbclusterautomatedbackup = new Elysia()
  .get('/#Action=DeleteDBClusterAutomatedBackup', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeletedbclusterautomatedbackupModel.GET_DeleteDBClusterAutomatedBackupQuery,
    headers: ActionDeletedbclusterautomatedbackupModel.GET_DeleteDBClusterAutomatedBackupHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        'Deletes automated backups using the <code>DbClusterResourceId</code> value of the source DB cluster or the Amazon Resource Name (ARN) of the automated backups.',
      operationId: 'GET_DeleteDBClusterAutomatedBackup',
    },
  })
  .post('/#Action=DeleteDBClusterAutomatedBackup', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeletedbclusterautomatedbackupModel.POST_DeleteDBClusterAutomatedBackupQuery,
    headers: ActionDeletedbclusterautomatedbackupModel.POST_DeleteDBClusterAutomatedBackupHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        'Deletes automated backups using the <code>DbClusterResourceId</code> value of the source DB cluster or the Amazon Resource Name (ARN) of the automated backups.',
      operationId: 'POST_DeleteDBClusterAutomatedBackup',
    },
  })
