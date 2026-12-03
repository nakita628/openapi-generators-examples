import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  BGPSessionInputAddressFamilySchema,
  BgpSessionListSchema,
  BgpSessionNeighborsSchema,
  BgpSessionSchema,
  DeviceActionInputTypeSchema,
  DeviceHealthRollupSchema,
  DeviceSchema,
  DeviceUsageListSchema,
  EventListSchema,
  FindTrafficBucketParameterSchema,
  FindTrafficDirectionParameterSchema,
  FindTrafficIntervalParameterSchema,
  FindTrafficTimeframeParameterSchema,
  FirmwareSetResponseSchema,
  IPAssignmentListSchema,
  IPAssignmentSchema,
  MetadataSchema,
  SSHKeyListSchema,
  UserdataSchema,
} from '../components'

const t = initTRPC.create()

export const devicesRouter = t.router({
  getDevicesId: t.procedure
    .input(type({ id: 'string.uuid', 'include?': 'string[]', 'exclude?': 'string[]' }))
    .output(DeviceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDevicesId: t.procedure
    .input(
      type({
        id: 'string.uuid',
        'include?': 'string[]',
        'exclude?': 'string[]',
        'always_pxe?': 'boolean',
        'billing_cycle?': 'string',
        'customdata?': 'unknown',
        'description?': 'string',
        'hostname?': 'string',
        'firmware_set_id?': 'string',
        'ipxe_script_url?': 'string',
        'locked?': type('boolean').describe(
          'Whether the device should be locked, preventing accidental deletion.',
        ),
        'network_frozen?': type('boolean').describe(
          'If true, this instance can not be converted to a different network type.',
        ),
        'spot_instance?': type('boolean').describe(
          'Can be set to false to convert a spot-market instance to on-demand.',
        ),
        'tags?': 'string[]',
        'userdata?': 'string',
      }),
    )
    .output(DeviceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDevicesId: t.procedure
    .input(type({ id: 'string.uuid', 'force_delete?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDevicesIdActions: t.procedure
    .input(
      type({
        id: 'string.uuid',
        type: DeviceActionInputTypeSchema,
        'force_delete?': type('boolean').describe(
          'May be required to perform actions under certain conditions',
        ),
        'deprovision_fast?': type('boolean').describe(
          'When type is `reinstall`, enabling fast deprovisioning will bypass full disk wiping.',
        ),
        'preserve_data?': type('boolean').describe(
          'When type is `reinstall`, preserve the existing data on all disks except the operating-system disk.',
        ),
        'operating_system?': type('string').describe(
          'When type is `reinstall`, use this `operating_system` (defaults to the current `operating system`)',
        ),
        'ipxe_script_url?': type('string').describe(
          'When type is `reinstall`, use this `ipxe_script_url` (`operating_system` must be `custom_ipxe`, defaults to the current `ipxe_script_url`)',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesIdBandwidth: t.procedure
    .input(type({ id: 'string.uuid', from: 'string', until: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesIdBgpNeighbors: t.procedure
    .input(type({ id: 'string.uuid', 'include?': 'string[]' }))
    .output(BgpSessionNeighborsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesIdBgpSessions: t.procedure
    .input(type({ id: 'string.uuid', 'include?': 'string[]' }))
    .output(BgpSessionListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDevicesIdBgpSessions: t.procedure
    .input(
      type({
        id: 'string.uuid',
        'include?': 'string[]',
        'address_family?': BGPSessionInputAddressFamilySchema,
        'default_route?': type('boolean').describe('Set the default route policy.'),
      }),
    )
    .output(BgpSessionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesIdCustomdata: t.procedure.input(type({ id: 'string.uuid' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getDevicesIdDiagnosticsScreenshot: t.procedure.input(type({ id: 'string.uuid' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getDevicesIdDiagnosticsHealthRollup: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(DeviceHealthRollupSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesIdEvents: t.procedure
    .input(
      type({
        id: 'string.uuid',
        'include?': 'string[]',
        'exclude?': 'string[]',
        'page?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100000',
        'per_page?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 1000',
      }),
    )
    .output(EventListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesIdFirmwareSets: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(FirmwareSetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesIdIps: t.procedure
    .input(type({ id: 'string.uuid', 'include?': 'string[]', 'exclude?': 'string[]' }))
    .output(IPAssignmentListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDevicesIdIps: t.procedure
    .input(
      type({
        'include?': 'string[]',
        'exclude?': 'string[]',
        id: 'string.uuid',
        address: 'string',
        'customdata?': type({}),
      }),
    )
    .output(IPAssignmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesIdMetadata: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(MetadataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesIdSshKeys: t.procedure
    .input(type({ id: 'string.uuid', 'Search string?': 'string', 'include?': 'string[]' }))
    .output(SSHKeyListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesIdTraffic: t.procedure
    .input(
      type({
        id: 'string.uuid',
        direction: FindTrafficDirectionParameterSchema,
        'interval?': FindTrafficIntervalParameterSchema,
        'bucket?': FindTrafficBucketParameterSchema,
        'timeframe?': FindTrafficTimeframeParameterSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesIdUsages: t.procedure
    .input(type({ id: 'string.uuid', 'created[after]?': 'string', 'created[before]?': 'string' }))
    .output(DeviceUsageListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesIdUserdata: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(UserdataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesInstanceIdIpsIdCustomdata: t.procedure
    .input(type({ instance_id: 'string.uuid', id: 'string.uuid' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
