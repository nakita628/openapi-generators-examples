import { Elysia } from 'elysia'
import {
  BackupIdSchema,
  BadRequestSchema,
  ClientRequestTokenSchema,
  DeleteOpenZFSVolumeOptionSchema,
  DeleteOpenZFSVolumeOptionsSchema,
  DeleteVolumeOntapConfigurationSchema,
  DeleteVolumeOntapResponseSchema,
  DeleteVolumeOpenZFSConfigurationSchema,
  DeleteVolumeRequestSchema,
  DeleteVolumeResponseSchema,
  FlagSchema,
  IncompatibleParameterErrorSchema,
  InternalServerErrorSchema,
  TagSchema,
  TagKeySchema,
  TagValueSchema,
  TagsSchema,
  VolumeIdSchema,
  VolumeLifecycleSchema,
  VolumeNotFoundSchema,
} from '../../components/schemas'
import { XAmzTargetAwssimbaapiserviceV20180301DeletevolumeModel } from './model'

export const xAmzTargetAwssimbaapiserviceV20180301Deletevolume = new Elysia()
  .model({
    BackupId: BackupIdSchema,
    BadRequest: BadRequestSchema,
    ClientRequestToken: ClientRequestTokenSchema,
    DeleteOpenZFSVolumeOption: DeleteOpenZFSVolumeOptionSchema,
    DeleteOpenZFSVolumeOptions: DeleteOpenZFSVolumeOptionsSchema,
    DeleteVolumeOntapConfiguration: DeleteVolumeOntapConfigurationSchema,
    DeleteVolumeOntapResponse: DeleteVolumeOntapResponseSchema,
    DeleteVolumeOpenZFSConfiguration: DeleteVolumeOpenZFSConfigurationSchema,
    DeleteVolumeRequest: DeleteVolumeRequestSchema,
    DeleteVolumeResponse: DeleteVolumeResponseSchema,
    Flag: FlagSchema,
    IncompatibleParameterError: IncompatibleParameterErrorSchema,
    InternalServerError: InternalServerErrorSchema,
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagValue: TagValueSchema,
    Tags: TagsSchema,
    VolumeId: VolumeIdSchema,
    VolumeLifecycle: VolumeLifecycleSchema,
    VolumeNotFound: VolumeNotFoundSchema,
  })
  .post('/#X-Amz-Target=AWSSimbaAPIService_v20180301.DeleteVolume', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwssimbaapiserviceV20180301DeletevolumeModel.DeleteVolumeHeaders,
    body: 'DeleteVolumeRequest',
    response: {
      200: 'DeleteVolumeResponse',
      480: 'BadRequest',
      481: 'IncompatibleParameterError',
      482: 'InternalServerError',
      483: 'VolumeNotFound',
    },
    detail: {
      tags: [],
      description: 'Deletes an Amazon FSx for NetApp ONTAP or Amazon FSx for OpenZFS volume.',
      operationId: 'DeleteVolume',
    },
  })
