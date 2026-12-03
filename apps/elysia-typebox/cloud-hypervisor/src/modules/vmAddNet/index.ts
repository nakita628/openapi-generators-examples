import { Elysia, t } from 'elysia'
import {
  IommuTypeSchema,
  NetConfigSchema,
  PciDeviceInfoSchema,
  RateLimiterConfigSchema,
  TokenBucketSchema,
} from '../../components/schemas'
import { VmAddNetModel } from './model'

export const vmAddNet = new Elysia()
  .model({
    IommuType: IommuTypeSchema,
    NetConfig: NetConfigSchema,
    PciDeviceInfo: PciDeviceInfoSchema,
    RateLimiterConfig: RateLimiterConfigSchema,
    TokenBucket: TokenBucketSchema,
  })
  .put('/vm.add-net', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'NetConfig',
    response: {
      200: 'PciDeviceInfo',
      204: t.Void(),
      400: t.Void(),
      404: t.Void(),
      409: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: [],
      summary: 'Add a new network device to the VM',
      operationId: 'putVm.addNet',
    },
  })
