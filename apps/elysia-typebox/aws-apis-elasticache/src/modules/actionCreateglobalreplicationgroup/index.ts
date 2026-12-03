import { Elysia, t } from 'elysia'
import { ActionCreateglobalreplicationgroupModel } from './model'

export const actionCreateglobalreplicationgroup = new Elysia()
  .get('/#Action=CreateGlobalReplicationGroup', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCreateglobalreplicationgroupModel.GET_CreateGlobalReplicationGroupQuery,
    headers: ActionCreateglobalreplicationgroupModel.GET_CreateGlobalReplicationGroupHeaders,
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
        '<p>Global Datastore for Redis offers fully managed, fast, reliable and secure cross-region replication. Using Global Datastore for Redis, you can create cross-region read replica clusters for ElastiCache for Redis to enable low-latency reads and disaster recovery across regions. For more information, see <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/Redis-Global-Datastore.html">Replication Across Regions Using Global Datastore</a>. </p> <ul> <li> <p>The <b>GlobalReplicationGroupIdSuffix</b> is the name of the Global datastore.</p> </li> <li> <p>The <b>PrimaryReplicationGroupId</b> represents the name of the primary cluster that accepts writes and will replicate updates to the secondary cluster.</p> </li> </ul>',
      operationId: 'GET_CreateGlobalReplicationGroup',
    },
  })
  .post('/#Action=CreateGlobalReplicationGroup', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCreateglobalreplicationgroupModel.POST_CreateGlobalReplicationGroupQuery,
    headers: ActionCreateglobalreplicationgroupModel.POST_CreateGlobalReplicationGroupHeaders,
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
        '<p>Global Datastore for Redis offers fully managed, fast, reliable and secure cross-region replication. Using Global Datastore for Redis, you can create cross-region read replica clusters for ElastiCache for Redis to enable low-latency reads and disaster recovery across regions. For more information, see <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/Redis-Global-Datastore.html">Replication Across Regions Using Global Datastore</a>. </p> <ul> <li> <p>The <b>GlobalReplicationGroupIdSuffix</b> is the name of the Global datastore.</p> </li> <li> <p>The <b>PrimaryReplicationGroupId</b> represents the name of the primary cluster that accepts writes and will replicate updates to the secondary cluster.</p> </li> </ul>',
      operationId: 'POST_CreateGlobalReplicationGroup',
    },
  })
