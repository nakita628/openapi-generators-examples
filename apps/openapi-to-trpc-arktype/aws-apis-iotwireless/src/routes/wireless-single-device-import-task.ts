import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  SidewalkManufacturingSnSchema,
  StartSingleWirelessDeviceImportTaskResponseSchema,
  TagSchema,
} from '../components'

const t = initTRPC.create()

export const wirelessSingleDeviceImportTaskRouter = t.router({
  postWirelessSingleDeviceImportTask: t.procedure
    .input(
      type({
        DestinationName: type('string')
          .and(/[a-zA-Z0-9-_]+/)
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe(
            'The name of the Sidewalk destination that describes the IoT rule to route messages from the device in the import task that will be onboarded to AWS IoT Wireless.',
          ),
        'ClientRequestToken?': type('string')
          .and(/^[a-zA-Z0-9-_]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe(
            'Each resource must have a unique client request token. If you try to create a new resource with the same token as a resource that already exists, an exception occurs. If you omit this value, AWS SDKs will automatically generate a unique client request.',
          ),
        'DeviceName?': type('string').describe(
          'The name of the wireless device for which an import task is being started.',
        ),
        'Tags?': type(type(TagSchema).array())
          .and(type('0 <= unknown[] <= 200'))
          .describe(
            'The tag to attach to the specified resource. Tags are metadata that you can use to manage a resource.',
          ),
        Sidewalk: type({
          'SidewalkManufacturingSn?': type(SidewalkManufacturingSnSchema).and(
            type('unknown').describe(
              'The Sidewalk manufacturing serial number (SMSN) of the device added to the import task.',
            ),
          ),
        }).describe('Information about an import task created for an individual Sidewalk device.'),
      }),
    )
    .output(StartSingleWirelessDeviceImportTaskResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
