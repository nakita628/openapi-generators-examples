import { Elysia, t } from 'elysia'
import { BlobSchema, S3StorageSchema, StringSchema } from '../../components/schemas'
import { ActionBundleinstanceModel } from './model'

export const actionBundleinstance = new Elysia()
  .model({ Blob: BlobSchema, S3Storage: S3StorageSchema, String: StringSchema })
  .get('/#Action=BundleInstance', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionBundleinstanceModel.GET_BundleInstanceQuery,
    headers: ActionBundleinstanceModel.GET_BundleInstanceHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Bundles an Amazon instance store-backed Windows instance.</p> <p>During bundling, only the root device volume (C:\\) is bundled. Data on other instance store volumes is not preserved.</p> <note> <p>This action is not applicable for Linux/Unix instances or Windows instances that are backed by Amazon EBS.</p> </note>',
      operationId: 'GET_BundleInstance',
    },
  })
  .post('/#Action=BundleInstance', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionBundleinstanceModel.POST_BundleInstanceQuery,
    headers: ActionBundleinstanceModel.POST_BundleInstanceHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Bundles an Amazon instance store-backed Windows instance.</p> <p>During bundling, only the root device volume (C:\\) is bundled. Data on other instance store volumes is not preserved.</p> <note> <p>This action is not applicable for Linux/Unix instances or Windows instances that are backed by Amazon EBS.</p> </note>',
      operationId: 'POST_BundleInstance',
    },
  })
