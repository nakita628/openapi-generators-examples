import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ApiMachineConfigSchema,
  ApiMachineGuestSchema,
  AppSchema,
  CreateAppRequestSchema,
  ExtendVolumeResponseSchema,
  LeaseSchema,
  ListAppsResponseSchema,
  MachineEventSchema,
  MachineSchema,
  MachineVersionSchema,
  ProcessStatSchema,
  VolumeSchema,
  VolumeSnapshotSchema,
} from '../components'

const t = initTRPC.create()

export const appsRouter = t.router({
  getApps: t.procedure
    .input(type({ org_slug: 'string' }))
    .output(ListAppsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApps: t.procedure.input(CreateAppRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAppsAppName: t.procedure
    .input(type({ app_name: 'string' }))
    .output(AppSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppsAppName: t.procedure.input(type({ app_name: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAppsAppNameMachines: t.procedure
    .input(type({ app_name: 'string', 'include_deleted?': 'boolean', 'region?': 'string' }))
    .output(type(MachineSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppNameMachines: t.procedure
    .input(
      type({
        app_name: 'string',
        'config?': ApiMachineConfigSchema.describe('An object defining the Machine configuration'),
        'lease_ttl?': 'number.integer',
        'lsvd?': 'boolean',
        'name?': type('string').describe(
          'Unique name for this Machine. If omitted, one is generated for you',
        ),
        'region?': type('string').describe(
          'The target region. Omitting this param launches in the same region as your WireGuard peer connection (somewhere near you).',
        ),
        'skip_launch?': 'boolean',
        'skip_service_registration?': 'boolean',
      }),
    )
    .output(MachineSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppNameMachinesMachineId: t.procedure
    .input(type({ app_name: 'string', machine_id: 'string' }))
    .output(MachineSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppNameMachinesMachineId: t.procedure
    .input(
      type({
        app_name: 'string',
        machine_id: 'string',
        'config?': ApiMachineConfigSchema.describe('An object defining the Machine configuration'),
        'current_version?': 'string',
        'lease_ttl?': 'number.integer',
        'lsvd?': 'boolean',
        'name?': type('string').describe(
          'Unique name for this Machine. If omitted, one is generated for you',
        ),
        'region?': type('string').describe(
          'The target region. Omitting this param launches in the same region as your WireGuard peer connection (somewhere near you).',
        ),
        'skip_launch?': 'boolean',
        'skip_service_registration?': 'boolean',
      }),
    )
    .output(MachineSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppsAppNameMachinesMachineId: t.procedure
    .input(type({ app_name: 'string', machine_id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppNameMachinesMachineIdCordon: t.procedure
    .input(type({ app_name: 'string', machine_id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppNameMachinesMachineIdEvents: t.procedure
    .input(type({ app_name: 'string', machine_id: 'string' }))
    .output(type(MachineEventSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppNameMachinesMachineIdExec: t.procedure
    .input(
      type({
        app_name: 'string',
        machine_id: 'string',
        'cmd?': type('string').describe('Deprecated: use Command instead'),
        'command?': 'string[]',
        'timeout?': 'number.integer',
      }),
    )
    .output(type('string'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppNameMachinesMachineIdLease: t.procedure
    .input(type({ app_name: 'string', machine_id: 'string' }))
    .output(LeaseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppNameMachinesMachineIdLease: t.procedure
    .input(
      type({
        app_name: 'string',
        machine_id: 'string',
        'description?': 'string',
        'ttl?': 'number.integer',
      }),
    )
    .output(LeaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppsAppNameMachinesMachineIdLease: t.procedure
    .input(type({ app_name: 'string', machine_id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppNameMachinesMachineIdMetadata: t.procedure
    .input(type({ app_name: 'string', machine_id: 'string' }))
    .output(type({ '[string]': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppNameMachinesMachineIdMetadataKey: t.procedure
    .input(type({ app_name: 'string', machine_id: 'string', key: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppsAppNameMachinesMachineIdMetadataKey: t.procedure
    .input(type({ app_name: 'string', machine_id: 'string', key: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppNameMachinesMachineIdPs: t.procedure
    .input(
      type({ app_name: 'string', machine_id: 'string', 'sort_by?': 'string', 'order?': 'string' }),
    )
    .output(type(ProcessStatSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppNameMachinesMachineIdRestart: t.procedure
    .input(type({ app_name: 'string', machine_id: 'string', 'timeout?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppNameMachinesMachineIdSignal: t.procedure
    .input(
      type({
        app_name: 'string',
        machine_id: 'string',
        'signal?':
          "'SIGABRT' | 'SIGALRM' | 'SIGFPE' | 'SIGHUP' | 'SIGILL' | 'SIGINT' | 'SIGKILL' | 'SIGPIPE' | 'SIGQUIT' | 'SIGSEGV' | 'SIGTERM' | 'SIGTRAP' | 'SIGUSR1'",
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppNameMachinesMachineIdStart: t.procedure
    .input(type({ app_name: 'string', machine_id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppNameMachinesMachineIdStop: t.procedure
    .input(
      type({ app_name: 'string', machine_id: 'string', 'signal?': 'string', 'timeout?': 'string' }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppNameMachinesMachineIdUncordon: t.procedure
    .input(type({ app_name: 'string', machine_id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppNameMachinesMachineIdVersions: t.procedure
    .input(type({ app_name: 'string', machine_id: 'string' }))
    .output(type(MachineVersionSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppNameMachinesMachineIdWait: t.procedure
    .input(
      type({
        app_name: 'string',
        machine_id: 'string',
        'instance_id?': 'string',
        'timeout?': 'number.integer',
        'state?': "'started' | 'stopped' | 'destroyed'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppNameVolumes: t.procedure
    .input(type({ app_name: 'string' }))
    .output(type(VolumeSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppNameVolumes: t.procedure
    .input(
      type({
        app_name: 'string',
        'compute?': ApiMachineGuestSchema,
        'encrypted?': 'boolean',
        'fstype?': 'string',
        'machines_only?': 'boolean',
        'name?': 'string',
        'region?': 'string',
        'require_unique_zone?': 'boolean',
        'size_gb?': 'number.integer',
        'snapshot_id?': type('string').describe('restore from snapshot'),
        'snapshot_retention?': 'number.integer',
        'source_volume_id?': type('string').describe('fork from remote volume'),
      }),
    )
    .output(VolumeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppNameVolumesVolumeId: t.procedure
    .input(type({ app_name: 'string', volume_id: 'string' }))
    .output(VolumeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppNameVolumesVolumeId: t.procedure
    .input(
      type({ app_name: 'string', volume_id: 'string', 'snapshot_retention?': 'number.integer' }),
    )
    .output(VolumeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppsAppNameVolumesVolumeId: t.procedure
    .input(type({ app_name: 'string', volume_id: 'string' }))
    .output(VolumeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAppsAppNameVolumesVolumeIdExtend: t.procedure
    .input(type({ app_name: 'string', volume_id: 'string', 'size_gb?': 'number.integer' }))
    .output(ExtendVolumeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsAppNameVolumesVolumeIdSnapshots: t.procedure
    .input(type({ app_name: 'string', volume_id: 'string' }))
    .output(type(VolumeSnapshotSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppsAppNameVolumesVolumeIdSnapshots: t.procedure
    .input(type({ app_name: 'string', volume_id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
