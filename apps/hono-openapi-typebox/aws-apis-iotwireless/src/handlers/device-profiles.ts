import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  TagSchema,
  ValidationExceptionSchema,
  ResourceNotFoundExceptionSchema,
  InternalServerExceptionSchema,
  ThrottlingExceptionSchema,
  ConflictExceptionSchema,
  AccessDeniedExceptionSchema,
  CreateDeviceProfileResponseSchema,
  SupportsClassBSchema,
  ClassBTimeoutSchema,
  PingSlotPeriodSchema,
  PingSlotDrSchema,
  PingSlotFreqSchema,
  SupportsClassCSchema,
  ClassCTimeoutSchema,
  MacVersionSchema,
  RegParamsRevisionSchema,
  RxDelay1Schema,
  RxDrOffset1Schema,
  RxDataRate2Schema,
  RxFreq2Schema,
  FactoryPresetFreqsListSchema,
  MaxEirpSchema,
  MaxDutyCycleSchema,
  RfRegionSchema,
  SupportsJoinSchema,
  Supports32BitFCntSchema,
  DeleteDeviceProfileResponseSchema,
  GetDeviceProfileResponseSchema,
  ListDeviceProfilesResponseSchema,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const deviceProfilesHandler = new Hono()
  .get(
    '/device-profiles',
    describeRoute({
      operationId: 'ListDeviceProfiles',
      description: 'Lists the device profiles registered to your AWS account.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListDeviceProfilesResponseSchema)),
            },
          },
        },
        '480': {
          description: 'ValidationException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
          },
        },
        '481': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'InternalServerException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServerExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          nextToken: Type.Optional(Type.String({ maxLength: 4096 })),
          maxResults: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
                (value) => Number(value) <= 250,
                () => 'must be <= 250',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          deviceProfileType: Type.Optional(
            Type.Union([Type.Literal('Sidewalk'), Type.Literal('LoRaWAN')]),
          ),
          MaxResults: Type.Optional(Type.String()),
          NextToken: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/device-profiles',
    describeRoute({
      operationId: 'CreateDeviceProfile',
      description: 'Creates a new device profile.',
      responses: {
        '201': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CreateDeviceProfileResponseSchema)),
            },
          },
        },
        '480': {
          description: 'ValidationException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
          },
        },
        '481': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ConflictException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConflictExceptionSchema)) },
          },
        },
        '483': {
          description: 'InternalServerException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServerExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          Name: Type.Optional(
            Type.String({ maxLength: 256, description: 'The name of the new resource.' }),
          ),
          LoRaWAN: Type.Optional(
            Type.Object(
              {
                SupportsClassB: Type.Optional(
                  Type.Intersect([
                    SupportsClassBSchema,
                    Type.Any({ description: 'The SupportsClassB value.' }),
                  ]),
                ),
                ClassBTimeout: Type.Optional(
                  Type.Intersect([
                    ClassBTimeoutSchema,
                    Type.Any({ description: 'The ClassBTimeout value.' }),
                  ]),
                ),
                PingSlotPeriod: Type.Optional(
                  Type.Intersect([
                    PingSlotPeriodSchema,
                    Type.Any({ description: 'The PingSlotPeriod value.' }),
                  ]),
                ),
                PingSlotDr: Type.Optional(
                  Type.Intersect([
                    PingSlotDrSchema,
                    Type.Any({ description: 'The PingSlotDR value.' }),
                  ]),
                ),
                PingSlotFreq: Type.Optional(
                  Type.Intersect([
                    PingSlotFreqSchema,
                    Type.Any({ description: 'The PingSlotFreq value.' }),
                  ]),
                ),
                SupportsClassC: Type.Optional(
                  Type.Intersect([
                    SupportsClassCSchema,
                    Type.Any({ description: 'The SupportsClassC value.' }),
                  ]),
                ),
                ClassCTimeout: Type.Optional(
                  Type.Intersect([
                    ClassCTimeoutSchema,
                    Type.Any({ description: 'The ClassCTimeout value.' }),
                  ]),
                ),
                MacVersion: Type.Optional(
                  Type.Intersect([
                    MacVersionSchema,
                    Type.Any({
                      description:
                        'The MAC version (such as OTAA 1.1 or OTAA 1.0.3) to use with this device profile.',
                    }),
                  ]),
                ),
                RegParamsRevision: Type.Optional(
                  Type.Intersect([
                    RegParamsRevisionSchema,
                    Type.Any({ description: 'The version of regional parameters.' }),
                  ]),
                ),
                RxDelay1: Type.Optional(
                  Type.Intersect([
                    RxDelay1Schema,
                    Type.Any({ description: 'The RXDelay1 value.' }),
                  ]),
                ),
                RxDrOffset1: Type.Optional(
                  Type.Intersect([
                    RxDrOffset1Schema,
                    Type.Any({ description: 'The RXDROffset1 value.' }),
                  ]),
                ),
                RxDataRate2: Type.Optional(
                  Type.Intersect([
                    RxDataRate2Schema,
                    Type.Any({ description: 'The RXDataRate2 value.' }),
                  ]),
                ),
                RxFreq2: Type.Optional(
                  Type.Intersect([RxFreq2Schema, Type.Any({ description: 'The RXFreq2 value.' })]),
                ),
                FactoryPresetFreqsList: Type.Optional(
                  Type.Intersect([
                    FactoryPresetFreqsListSchema,
                    Type.Any({
                      description: 'The list of values that make up the FactoryPresetFreqs value.',
                    }),
                  ]),
                ),
                MaxEirp: Type.Optional(
                  Type.Intersect([MaxEirpSchema, Type.Any({ description: 'The MaxEIRP value.' })]),
                ),
                MaxDutyCycle: Type.Optional(
                  Type.Intersect([
                    MaxDutyCycleSchema,
                    Type.Any({ description: 'The MaxDutyCycle value.' }),
                  ]),
                ),
                RfRegion: Type.Optional(
                  Type.Intersect([
                    RfRegionSchema,
                    Type.Any({ description: 'The frequency band (RFRegion) value.' }),
                  ]),
                ),
                SupportsJoin: Type.Optional(
                  Type.Intersect([
                    SupportsJoinSchema,
                    Type.Any({ description: 'The SupportsJoin value.' }),
                  ]),
                ),
                Supports32BitFCnt: Type.Optional(
                  Type.Intersect([
                    Supports32BitFCntSchema,
                    Type.Any({ description: 'The Supports32BitFCnt value.' }),
                  ]),
                ),
              },
              { description: 'LoRaWANDeviceProfile object.' },
            ),
          ),
          Tags: Type.Optional(
            Type.Array(TagSchema, {
              minItems: 0,
              maxItems: 200,
              description:
                'The tag to attach to the specified resource. Tags are metadata that you can use to manage a resource.',
            }),
          ),
          ClientRequestToken: Type.Optional(
            Type.String({
              pattern: '^[a-zA-Z0-9-_]+$',
              minLength: 1,
              maxLength: 64,
              description:
                'Each resource must have a unique client request token. If you try to create a new resource with the same token as a resource that already exists, an exception occurs. If you omit this value, AWS SDKs will automatically generate a unique client request.',
            }),
          ),
          Sidewalk: Type.Optional(
            Type.Object({}, { description: 'Sidewalk object for creating a device profile.' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/device-profiles/:Id',
    describeRoute({
      operationId: 'GetDeviceProfile',
      description: 'Gets information about a device profile.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetDeviceProfileResponseSchema)),
            },
          },
        },
        '480': {
          description: 'ValidationException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
          },
        },
        '481': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'InternalServerException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServerExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ Id: Type.String({ maxLength: 256 }) }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/device-profiles/:Id',
    describeRoute({
      operationId: 'DeleteDeviceProfile',
      description: 'Deletes a device profile.',
      responses: {
        '204': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DeleteDeviceProfileResponseSchema)),
            },
          },
        },
        '480': {
          description: 'ValidationException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
          },
        },
        '481': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'InternalServerException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServerExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'ConflictException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConflictExceptionSchema)) },
          },
        },
        '485': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ Id: Type.String({ maxLength: 256 }) }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
