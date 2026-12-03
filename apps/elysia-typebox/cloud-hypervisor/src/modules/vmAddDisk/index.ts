import { Elysia, t } from 'elysia'
import {
  DiskConfigSchema,
  ImageTypeSchema,
  IommuTypeSchema,
  LockGranularitySchema,
  PciDeviceInfoSchema,
  RateLimiterConfigSchema,
  TokenBucketSchema,
  VirtQueueAffinitySchema,
} from '../../components/schemas'
import { VmAddDiskModel } from './model'

export const vmAddDisk = new Elysia()
  .model({
    DiskConfig: DiskConfigSchema,
    ImageType: ImageTypeSchema,
    IommuType: IommuTypeSchema,
    LockGranularity: LockGranularitySchema,
    PciDeviceInfo: PciDeviceInfoSchema,
    RateLimiterConfig: RateLimiterConfigSchema,
    TokenBucket: TokenBucketSchema,
    VirtQueueAffinity: VirtQueueAffinitySchema,
  })
  .put('/vm.add-disk', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'DiskConfig',
    response: {
      200: 'PciDeviceInfo',
      204: t.Void(),
      400: t.Void(),
      404: t.Void(),
      409: t.Void(),
      500: t.Void(),
    },
    detail: { tags: [], summary: 'Add a new disk to the VM', operationId: 'putVm.addDisk' },
  })
