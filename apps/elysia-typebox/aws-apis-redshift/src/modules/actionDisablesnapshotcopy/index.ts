import { Elysia, t } from 'elysia'
import { ActionDisablesnapshotcopyModel } from './model'

export const actionDisablesnapshotcopy = new Elysia()
  .get('/#Action=DisableSnapshotCopy', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDisablesnapshotcopyModel.GET_DisableSnapshotCopyQuery,
    headers: ActionDisablesnapshotcopyModel.GET_DisableSnapshotCopyHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void(), 483: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Disables the automatic copying of snapshots from one region to another region for a specified cluster.</p> <p>If your cluster and its snapshots are encrypted using an encrypted symmetric key from Key Management Service, use <a>DeleteSnapshotCopyGrant</a> to delete the grant that grants Amazon Redshift permission to the key in the destination region. </p>',
      operationId: 'GET_DisableSnapshotCopy',
    },
  })
  .post('/#Action=DisableSnapshotCopy', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDisablesnapshotcopyModel.POST_DisableSnapshotCopyQuery,
    headers: ActionDisablesnapshotcopyModel.POST_DisableSnapshotCopyHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void(), 483: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Disables the automatic copying of snapshots from one region to another region for a specified cluster.</p> <p>If your cluster and its snapshots are encrypted using an encrypted symmetric key from Key Management Service, use <a>DeleteSnapshotCopyGrant</a> to delete the grant that grants Amazon Redshift permission to the key in the destination region. </p>',
      operationId: 'POST_DisableSnapshotCopy',
    },
  })
