import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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

export const deviceProfilesHandler = new Hono()
  .get(
    '/device-profiles',
    describeRoute({
      operationId: 'ListDeviceProfiles',
      description: 'Lists the device profiles registered to your AWS account.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(ListDeviceProfilesResponseSchema) } },
        },
        '480': {
          description: 'ValidationException',
          content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
        },
        '481': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '482': {
          description: 'InternalServerException',
          content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
        },
        '483': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        'nextToken?': type('string').narrow(
          (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
        ),
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 250')
          .describe('The maximum number of results to return in this operation.'),
        'deviceProfileType?': "'Sidewalk' | 'LoRaWAN'",
        'MaxResults?': 'string',
        'NextToken?': 'string',
      }),
    ),
    validator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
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
          content: { 'application/json': { schema: resolver(CreateDeviceProfileResponseSchema) } },
        },
        '480': {
          description: 'ValidationException',
          content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
        },
        '481': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '482': {
          description: 'ConflictException',
          content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
        },
        '483': {
          description: 'InternalServerException',
          content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
        },
        '484': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
      },
    }),
    validator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    validator(
      'json',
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
          content: { 'application/json': { schema: resolver(GetDeviceProfileResponseSchema) } },
        },
        '480': {
          description: 'ValidationException',
          content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
        },
        '481': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '483': {
          description: 'InternalServerException',
          content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
        },
        '484': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      type({
        Id: type('string').narrow(
          (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
        ),
      }),
    ),
    validator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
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
          content: { 'application/json': { schema: resolver(DeleteDeviceProfileResponseSchema) } },
        },
        '480': {
          description: 'ValidationException',
          content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
        },
        '481': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '483': {
          description: 'InternalServerException',
          content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
        },
        '484': {
          description: 'ConflictException',
          content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
        },
        '485': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      type({
        Id: type('string').narrow(
          (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
        ),
      }),
    ),
    validator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
