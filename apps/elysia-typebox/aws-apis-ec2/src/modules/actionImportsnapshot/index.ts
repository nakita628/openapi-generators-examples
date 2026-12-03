import { Elysia, t } from 'elysia'
import {
  DateTimeSchema,
  DoubleSchema,
  ResourceTypeSchema,
  StringSchema,
  TagSchema,
  TagListSchema,
  TagSpecificationSchema,
  UserBucketSchema,
} from '../../components/schemas'
import { ActionImportsnapshotModel } from './model'

export const actionImportsnapshot = new Elysia()
  .model({
    DateTime: DateTimeSchema,
    Double: DoubleSchema,
    ResourceType: ResourceTypeSchema,
    String: StringSchema,
    Tag: TagSchema,
    TagList: TagListSchema,
    TagSpecification: TagSpecificationSchema,
    UserBucket: UserBucketSchema,
  })
  .get('/#Action=ImportSnapshot', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionImportsnapshotModel.GET_ImportSnapshotQuery,
    headers: ActionImportsnapshotModel.GET_ImportSnapshotHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Imports a disk into an EBS snapshot.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/vm-import/latest/userguide/vmimport-import-snapshot.html">Importing a disk as a snapshot using VM Import/Export</a> in the <i>VM Import/Export User Guide</i>.</p>',
      operationId: 'GET_ImportSnapshot',
    },
  })
  .post('/#Action=ImportSnapshot', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionImportsnapshotModel.POST_ImportSnapshotQuery,
    headers: ActionImportsnapshotModel.POST_ImportSnapshotHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Imports a disk into an EBS snapshot.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/vm-import/latest/userguide/vmimport-import-snapshot.html">Importing a disk as a snapshot using VM Import/Export</a> in the <i>VM Import/Export User Guide</i>.</p>',
      operationId: 'POST_ImportSnapshot',
    },
  })
