import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ClassBTimeoutSchema,
  ClassCTimeoutSchema,
  CreateDeviceProfileResponseSchema,
  DeleteDeviceProfileResponseSchema,
  FactoryPresetFreqsListSchema,
  GetDeviceProfileResponseSchema,
  ListDeviceProfilesResponseSchema,
  MacVersionSchema,
  MaxDutyCycleSchema,
  MaxEirpSchema,
  PingSlotDrSchema,
  PingSlotFreqSchema,
  PingSlotPeriodSchema,
  RegParamsRevisionSchema,
  RfRegionSchema,
  RxDataRate2Schema,
  RxDelay1Schema,
  RxDrOffset1Schema,
  RxFreq2Schema,
  Supports32BitFCntSchema,
  SupportsClassBSchema,
  SupportsClassCSchema,
  SupportsJoinSchema,
  TagSchema,
} from '../components'

const t = initTRPC.create()

export const deviceProfilesRouter = t.router({
  getDeviceProfiles: t.procedure
    .input(
      type({
        'nextToken?': type('string').narrow(
          (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
        ),
        'maxResults?': type('number.integer >= 0 & number.integer <= 250').describe(
          'The maximum number of results to return in this operation.',
        ),
        'deviceProfileType?': "'Sidewalk' | 'LoRaWAN'",
        'MaxResults?': 'string',
        'NextToken?': 'string',
      }),
    )
    .output(ListDeviceProfilesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceProfiles: t.procedure
    .input(
      type({
        'Name?': type('string')
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('The name of the new resource.'),
        'LoRaWAN?': type({
          'SupportsClassB?': type(SupportsClassBSchema).and(
            type('unknown').describe('The SupportsClassB value.'),
          ),
          'ClassBTimeout?': type(ClassBTimeoutSchema).and(
            type('unknown').describe('The ClassBTimeout value.'),
          ),
          'PingSlotPeriod?': type(PingSlotPeriodSchema).and(
            type('unknown').describe('The PingSlotPeriod value.'),
          ),
          'PingSlotDr?': type(PingSlotDrSchema).and(
            type('unknown').describe('The PingSlotDR value.'),
          ),
          'PingSlotFreq?': type(PingSlotFreqSchema).and(
            type('unknown').describe('The PingSlotFreq value.'),
          ),
          'SupportsClassC?': type(SupportsClassCSchema).and(
            type('unknown').describe('The SupportsClassC value.'),
          ),
          'ClassCTimeout?': type(ClassCTimeoutSchema).and(
            type('unknown').describe('The ClassCTimeout value.'),
          ),
          'MacVersion?': type(MacVersionSchema).and(
            type('unknown').describe(
              'The MAC version (such as OTAA 1.1 or OTAA 1.0.3) to use with this device profile.',
            ),
          ),
          'RegParamsRevision?': type(RegParamsRevisionSchema).and(
            type('unknown').describe('The version of regional parameters.'),
          ),
          'RxDelay1?': type(RxDelay1Schema).and(type('unknown').describe('The RXDelay1 value.')),
          'RxDrOffset1?': type(RxDrOffset1Schema).and(
            type('unknown').describe('The RXDROffset1 value.'),
          ),
          'RxDataRate2?': type(RxDataRate2Schema).and(
            type('unknown').describe('The RXDataRate2 value.'),
          ),
          'RxFreq2?': type(RxFreq2Schema).and(type('unknown').describe('The RXFreq2 value.')),
          'FactoryPresetFreqsList?': type(FactoryPresetFreqsListSchema).and(
            type('unknown').describe(
              'The list of values that make up the FactoryPresetFreqs value.',
            ),
          ),
          'MaxEirp?': type(MaxEirpSchema).and(type('unknown').describe('The MaxEIRP value.')),
          'MaxDutyCycle?': type(MaxDutyCycleSchema).and(
            type('unknown').describe('The MaxDutyCycle value.'),
          ),
          'RfRegion?': type(RfRegionSchema).and(
            type('unknown').describe('The frequency band (RFRegion) value.'),
          ),
          'SupportsJoin?': type(SupportsJoinSchema).and(
            type('unknown').describe('The SupportsJoin value.'),
          ),
          'Supports32BitFCnt?': type(Supports32BitFCntSchema).and(
            type('unknown').describe('The Supports32BitFCnt value.'),
          ),
        }).describe('LoRaWANDeviceProfile object.'),
        'Tags?': type(type(TagSchema).array())
          .and(type('0 <= unknown[] <= 200'))
          .describe(
            'The tag to attach to the specified resource. Tags are metadata that you can use to manage a resource.',
          ),
        'ClientRequestToken?': type('string')
          .and(/^[a-zA-Z0-9-_]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe(
            'Each resource must have a unique client request token. If you try to create a new resource with the same token as a resource that already exists, an exception occurs. If you omit this value, AWS SDKs will automatically generate a unique client request.',
          ),
        'Sidewalk?': type({}).describe('Sidewalk object for creating a device profile.'),
      }),
    )
    .output(CreateDeviceProfileResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceProfilesId: t.procedure
    .input(
      type({
        Id: type('string').narrow(
          (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
        ),
      }),
    )
    .output(GetDeviceProfileResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDeviceProfilesId: t.procedure
    .input(
      type({
        Id: type('string').narrow(
          (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
        ),
      }),
    )
    .output(DeleteDeviceProfileResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
