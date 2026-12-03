import { Elysia, t } from 'elysia'
import { ActionStartdbinstanceautomatedbackupsreplicationModel } from './model'

export const actionStartdbinstanceautomatedbackupsreplication = new Elysia()
  .get('/#Action=StartDBInstanceAutomatedBackupsReplication', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionStartdbinstanceautomatedbackupsreplicationModel.GET_StartDBInstanceAutomatedBackupsReplicationQuery,
    headers:
      ActionStartdbinstanceautomatedbackupsreplicationModel.GET_StartDBInstanceAutomatedBackupsReplicationHeaders,
    response: {
      200: t.Void(),
      480: t.Void(),
      481: t.Void(),
      482: t.Void(),
      483: t.Void(),
      484: t.Void(),
    },
    detail: {
      tags: [],
      description:
        '<p>Enables replication of automated backups to a different Amazon Web Services Region.</p> <p>This command doesn\'t apply to RDS Custom.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_ReplicateBackups.html"> Replicating Automated Backups to Another Amazon Web Services Region</a> in the <i>Amazon RDS User Guide.</i> </p>',
      operationId: 'GET_StartDBInstanceAutomatedBackupsReplication',
    },
  })
  .post('/#Action=StartDBInstanceAutomatedBackupsReplication', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionStartdbinstanceautomatedbackupsreplicationModel.POST_StartDBInstanceAutomatedBackupsReplicationQuery,
    headers:
      ActionStartdbinstanceautomatedbackupsreplicationModel.POST_StartDBInstanceAutomatedBackupsReplicationHeaders,
    response: {
      200: t.Void(),
      480: t.Void(),
      481: t.Void(),
      482: t.Void(),
      483: t.Void(),
      484: t.Void(),
    },
    detail: {
      tags: [],
      description:
        '<p>Enables replication of automated backups to a different Amazon Web Services Region.</p> <p>This command doesn\'t apply to RDS Custom.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_ReplicateBackups.html"> Replicating Automated Backups to Another Amazon Web Services Region</a> in the <i>Amazon RDS User Guide.</i> </p>',
      operationId: 'POST_StartDBInstanceAutomatedBackupsReplication',
    },
  })
