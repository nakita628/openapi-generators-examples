import { t, type UnwrapSchema } from 'elysia'
import {
  ClassBTimeoutSchema,
  ClassCTimeoutSchema,
  FactoryPresetFreqsListSchema,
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
} from '../../components/schemas'

export const DeviceProfilesModel = {
  ListDeviceProfilesQuery: t.Object({
    nextToken: t.Optional(t.String({ maxLength: 4096 })),
    maxResults: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 250,
        description: 'The maximum number of results to return in this operation.',
      }),
    ),
    deviceProfileType: t.Optional(t.UnionEnum(['Sidewalk', 'LoRaWAN'], { default: undefined })),
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListDeviceProfilesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateDeviceProfileHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateDeviceProfileBody: t.Object({
    Name: t.Optional(t.String({ maxLength: 256, description: 'The name of the new resource.' })),
    LoRaWAN: t.Optional(
      t.Object(
        {
          SupportsClassB: t.Optional(t.Intersect([SupportsClassBSchema, t.Unknown()])),
          ClassBTimeout: t.Optional(t.Intersect([ClassBTimeoutSchema, t.Unknown()])),
          PingSlotPeriod: t.Optional(t.Intersect([PingSlotPeriodSchema, t.Unknown()])),
          PingSlotDr: t.Optional(t.Intersect([PingSlotDrSchema, t.Unknown()])),
          PingSlotFreq: t.Optional(t.Intersect([PingSlotFreqSchema, t.Unknown()])),
          SupportsClassC: t.Optional(t.Intersect([SupportsClassCSchema, t.Unknown()])),
          ClassCTimeout: t.Optional(t.Intersect([ClassCTimeoutSchema, t.Unknown()])),
          MacVersion: t.Optional(t.Intersect([MacVersionSchema, t.Unknown()])),
          RegParamsRevision: t.Optional(t.Intersect([RegParamsRevisionSchema, t.Unknown()])),
          RxDelay1: t.Optional(t.Intersect([RxDelay1Schema, t.Unknown()])),
          RxDrOffset1: t.Optional(t.Intersect([RxDrOffset1Schema, t.Unknown()])),
          RxDataRate2: t.Optional(t.Intersect([RxDataRate2Schema, t.Unknown()])),
          RxFreq2: t.Optional(t.Intersect([RxFreq2Schema, t.Unknown()])),
          FactoryPresetFreqsList: t.Optional(
            t.Intersect([FactoryPresetFreqsListSchema, t.Unknown()]),
          ),
          MaxEirp: t.Optional(t.Intersect([MaxEirpSchema, t.Unknown()])),
          MaxDutyCycle: t.Optional(t.Intersect([MaxDutyCycleSchema, t.Unknown()])),
          RfRegion: t.Optional(t.Intersect([RfRegionSchema, t.Unknown()])),
          SupportsJoin: t.Optional(t.Intersect([SupportsJoinSchema, t.Unknown()])),
          Supports32BitFCnt: t.Optional(t.Intersect([Supports32BitFCntSchema, t.Unknown()])),
        },
        { description: 'LoRaWANDeviceProfile object.' },
      ),
    ),
    Tags: t.Optional(
      t.Array(TagSchema, {
        minItems: 0,
        maxItems: 200,
        description:
          'The tag to attach to the specified resource. Tags are metadata that you can use to manage a resource.',
      }),
    ),
    ClientRequestToken: t.Optional(
      t.String({
        pattern: '^[a-zA-Z0-9-_]+$',
        minLength: 1,
        maxLength: 64,
        description:
          'Each resource must have a unique client request token. If you try to create a new resource with the same token as a resource that already exists, an exception occurs. If you omit this value, AWS SDKs will automatically generate a unique client request.',
      }),
    ),
    Sidewalk: t.Optional(
      t.Object({}, { description: 'Sidewalk object for creating a device profile.' }),
    ),
  }),
  GetDeviceProfileParams: t.Object({ Id: t.String({ maxLength: 256 }) }),
  GetDeviceProfileHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DeleteDeviceProfileParams: t.Object({ Id: t.String({ maxLength: 256 }) }),
  DeleteDeviceProfileHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type DeviceProfilesModel = {
  [k in keyof typeof DeviceProfilesModel]: UnwrapSchema<(typeof DeviceProfilesModel)[k]>
}
