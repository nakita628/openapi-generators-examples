import { Elysia, t } from 'elysia'
import { ActionAuthorizesnapshotaccessModel } from './model'

export const actionAuthorizesnapshotaccess = new Elysia()
  .get('/#Action=AuthorizeSnapshotAccess', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionAuthorizesnapshotaccessModel.GET_AuthorizeSnapshotAccessQuery,
    headers: ActionAuthorizesnapshotaccessModel.GET_AuthorizeSnapshotAccessHeaders,
    response: {
      200: t.Void(),
      480: t.Void(),
      481: t.Void(),
      482: t.Void(),
      483: t.Void(),
      484: t.Void(),
      485: t.Void(),
      486: t.Void(),
    },
    detail: {
      tags: [],
      description:
        '<p>Authorizes the specified Amazon Web Services account to restore the specified snapshot.</p> <p> For more information about working with snapshots, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-snapshots.html">Amazon Redshift Snapshots</a> in the <i>Amazon Redshift Cluster Management Guide</i>.</p>',
      operationId: 'GET_AuthorizeSnapshotAccess',
    },
  })
  .post('/#Action=AuthorizeSnapshotAccess', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionAuthorizesnapshotaccessModel.POST_AuthorizeSnapshotAccessQuery,
    headers: ActionAuthorizesnapshotaccessModel.POST_AuthorizeSnapshotAccessHeaders,
    response: {
      200: t.Void(),
      480: t.Void(),
      481: t.Void(),
      482: t.Void(),
      483: t.Void(),
      484: t.Void(),
      485: t.Void(),
      486: t.Void(),
    },
    detail: {
      tags: [],
      description:
        '<p>Authorizes the specified Amazon Web Services account to restore the specified snapshot.</p> <p> For more information about working with snapshots, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-snapshots.html">Amazon Redshift Snapshots</a> in the <i>Amazon Redshift Cluster Management Guide</i>.</p>',
      operationId: 'POST_AuthorizeSnapshotAccess',
    },
  })
