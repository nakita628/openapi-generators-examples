import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  DeleteWirelessDeviceImportTaskResponseSchema,
  DeviceCreationFileSchema,
  GetWirelessDeviceImportTaskResponseSchema,
  RoleSchema,
  StartWirelessDeviceImportTaskResponseSchema,
  TagSchema,
  UpdateWirelessDeviceImportTaskResponseSchema,
} from '../components'

const t = initTRPC.create()

export const wirelessDeviceImportTaskRouter = t.router({
  getWirelessDeviceImportTaskId: t.procedure
    .input(
      type({
        Id: type('string').narrow(
          (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
        ),
      }),
    )
    .output(GetWirelessDeviceImportTaskResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWirelessDeviceImportTaskId: t.procedure
    .input(
      type({
        Id: type('string').narrow(
          (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
        ),
      }),
    )
    .output(DeleteWirelessDeviceImportTaskResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchWirelessDeviceImportTaskId: t.procedure
    .input(
      type({
        Id: type('string').narrow(
          (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
        ),
        Sidewalk: type({
          'DeviceCreationFile?': type(DeviceCreationFileSchema).and(
            type('unknown').describe(
              "The CSV file contained in an S3 bucket that's used for appending devices to an existing import task.",
            ),
          ),
        }).describe('Sidewalk object information for updating an import task.'),
      }),
    )
    .output(UpdateWirelessDeviceImportTaskResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWirelessDeviceImportTask: t.procedure
    .input(
      type({
        DestinationName: type('string')
          .and(/[a-zA-Z0-9-_]+/)
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe(
            'The name of the Sidewalk destination that describes the IoT rule to route messages from the devices in the import task that are onboarded to AWS IoT Wireless.',
          ),
        'ClientRequestToken?': type('string')
          .and(/^[a-zA-Z0-9-_]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe(
            'Each resource must have a unique client request token. If you try to create a new resource with the same token as a resource that already exists, an exception occurs. If you omit this value, AWS SDKs will automatically generate a unique client request.',
          ),
        'Tags?': type(type(TagSchema).array())
          .and(type('0 <= unknown[] <= 200'))
          .describe(
            'The tag to attach to the specified resource. Tags are metadata that you can use to manage a resource.',
          ),
        Sidewalk: type({
          'DeviceCreationFile?': type(DeviceCreationFileSchema).and(
            type('unknown').describe(
              "The CSV file contained in an S3 bucket that's used for adding devices to an import task.",
            ),
          ),
          'Role?': type(RoleSchema).and(
            type('unknown').describe(
              'The IAM role that allows AWS IoT Wireless to access the CSV file in the S3 bucket.',
            ),
          ),
        }).describe('Information about an import task created for bulk provisioning.'),
      }),
    )
    .output(StartWirelessDeviceImportTaskResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
