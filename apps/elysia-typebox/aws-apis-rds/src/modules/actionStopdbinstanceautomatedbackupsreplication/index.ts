import { Elysia, t } from 'elysia'
import { ActionStopdbinstanceautomatedbackupsreplicationModel } from './model'

export const actionStopdbinstanceautomatedbackupsreplication = new Elysia()
  .get('/#Action=StopDBInstanceAutomatedBackupsReplication', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionStopdbinstanceautomatedbackupsreplicationModel.GET_StopDBInstanceAutomatedBackupsReplicationQuery,
    headers:
      ActionStopdbinstanceautomatedbackupsreplicationModel.GET_StopDBInstanceAutomatedBackupsReplicationHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Stops automated backup replication for a DB instance.</p> <p>This command doesn\'t apply to RDS Custom, Aurora MySQL, and Aurora PostgreSQL.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_ReplicateBackups.html"> Replicating Automated Backups to Another Amazon Web Services Region</a> in the <i>Amazon RDS User Guide.</i> </p>',
      operationId: 'GET_StopDBInstanceAutomatedBackupsReplication',
    },
  })
  .post('/#Action=StopDBInstanceAutomatedBackupsReplication', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionStopdbinstanceautomatedbackupsreplicationModel.POST_StopDBInstanceAutomatedBackupsReplicationQuery,
    headers:
      ActionStopdbinstanceautomatedbackupsreplicationModel.POST_StopDBInstanceAutomatedBackupsReplicationHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Stops automated backup replication for a DB instance.</p> <p>This command doesn\'t apply to RDS Custom, Aurora MySQL, and Aurora PostgreSQL.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_ReplicateBackups.html"> Replicating Automated Backups to Another Amazon Web Services Region</a> in the <i>Amazon RDS User Guide.</i> </p>',
      operationId: 'POST_StopDBInstanceAutomatedBackupsReplication',
    },
  })
