import { Elysia, t } from 'elysia'
import {
  BooleanSchema,
  InstanceIdWithVolumeResolverSchema,
  ResourceTypeSchema,
  StringSchema,
  TagSchema,
  TagListSchema,
  TagSpecificationSchema,
  VolumeIdSchema,
  VolumeIdStringListSchema,
} from '../../components/schemas'
import { ActionCreatesnapshotsModel } from './model'

export const actionCreatesnapshots = new Elysia()
  .model({
    Boolean: BooleanSchema,
    InstanceIdWithVolumeResolver: InstanceIdWithVolumeResolverSchema,
    ResourceType: ResourceTypeSchema,
    String: StringSchema,
    Tag: TagSchema,
    TagList: TagListSchema,
    TagSpecification: TagSpecificationSchema,
    VolumeId: VolumeIdSchema,
    VolumeIdStringList: VolumeIdStringListSchema,
  })
  .get('/#Action=CreateSnapshots', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCreatesnapshotsModel.GET_CreateSnapshotsQuery,
    headers: ActionCreatesnapshotsModel.GET_CreateSnapshotsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Creates crash-consistent snapshots of multiple EBS volumes and stores the data in S3. Volumes are chosen by specifying an instance. Any attached volumes will produce one snapshot each that is crash-consistent across the instance.</p> <p>You can include all of the volumes currently attached to the instance, or you can exclude the root volume or specific data (non-root) volumes from the multi-volume snapshot set.</p> <p>You can create multi-volume snapshots of instances in a Region and instances on an Outpost. If you create snapshots from an instance in a Region, the snapshots must be stored in the same Region as the instance. If you create snapshots from an instance on an Outpost, the snapshots can be stored on the same Outpost as the instance, or in the Region for that Outpost.</p>',
      operationId: 'GET_CreateSnapshots',
    },
  })
  .post('/#Action=CreateSnapshots', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCreatesnapshotsModel.POST_CreateSnapshotsQuery,
    headers: ActionCreatesnapshotsModel.POST_CreateSnapshotsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Creates crash-consistent snapshots of multiple EBS volumes and stores the data in S3. Volumes are chosen by specifying an instance. Any attached volumes will produce one snapshot each that is crash-consistent across the instance.</p> <p>You can include all of the volumes currently attached to the instance, or you can exclude the root volume or specific data (non-root) volumes from the multi-volume snapshot set.</p> <p>You can create multi-volume snapshots of instances in a Region and instances on an Outpost. If you create snapshots from an instance in a Region, the snapshots must be stored in the same Region as the instance. If you create snapshots from an instance on an Outpost, the snapshots can be stored on the same Outpost as the instance, or in the Region for that Outpost.</p>',
      operationId: 'POST_CreateSnapshots',
    },
  })
