import { Elysia, t } from 'elysia'
import { StringSchema, TagSchema } from '../../components/schemas'
import { ActionCreatesnapshotcopygrantModel } from './model'

export const actionCreatesnapshotcopygrant = new Elysia()
  .model({ String: StringSchema, Tag: TagSchema })
  .get('/#Action=CreateSnapshotCopyGrant', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCreatesnapshotcopygrantModel.GET_CreateSnapshotCopyGrantQuery,
    headers: ActionCreatesnapshotcopygrantModel.GET_CreateSnapshotCopyGrantHeaders,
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
        '<p>Creates a snapshot copy grant that permits Amazon Redshift to use an encrypted symmetric key from Key Management Service (KMS) to encrypt copied snapshots in a destination region.</p> <p> For more information about managing snapshot copy grants, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-db-encryption.html">Amazon Redshift Database Encryption</a> in the <i>Amazon Redshift Cluster Management Guide</i>. </p>',
      operationId: 'GET_CreateSnapshotCopyGrant',
    },
  })
  .post('/#Action=CreateSnapshotCopyGrant', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCreatesnapshotcopygrantModel.POST_CreateSnapshotCopyGrantQuery,
    headers: ActionCreatesnapshotcopygrantModel.POST_CreateSnapshotCopyGrantHeaders,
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
        '<p>Creates a snapshot copy grant that permits Amazon Redshift to use an encrypted symmetric key from Key Management Service (KMS) to encrypt copied snapshots in a destination region.</p> <p> For more information about managing snapshot copy grants, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-db-encryption.html">Amazon Redshift Database Encryption</a> in the <i>Amazon Redshift Cluster Management Guide</i>. </p>',
      operationId: 'POST_CreateSnapshotCopyGrant',
    },
  })
