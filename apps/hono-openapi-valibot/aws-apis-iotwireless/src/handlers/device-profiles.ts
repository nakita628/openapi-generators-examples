import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          nextToken: v.pipe(v.string(), v.maxCodePoints(4096)),
          maxResults: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 250 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
              v.maxValue(250),
            ),
            v.description('The maximum number of results to return in this operation.'),
          ),
          deviceProfileType: v.picklist(['Sidewalk', 'LoRaWAN']),
          MaxResults: v.string(),
          NextToken: v.string(),
        }),
      ),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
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
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    validator(
      'json',
      v.partial(
        v.object({
          Name: v.pipe(
            v.pipe(v.string(), v.maxCodePoints(256)),
            v.description('The name of the new resource.'),
          ),
          LoRaWAN: v.pipe(
            v.partial(
              v.object({
                SupportsClassB: v.intersect([
                  SupportsClassBSchema,
                  v.pipe(v.any(), v.description('The SupportsClassB value.')),
                ]),
                ClassBTimeout: v.intersect([
                  ClassBTimeoutSchema,
                  v.pipe(v.any(), v.description('The ClassBTimeout value.')),
                ]),
                PingSlotPeriod: v.intersect([
                  PingSlotPeriodSchema,
                  v.pipe(v.any(), v.description('The PingSlotPeriod value.')),
                ]),
                PingSlotDr: v.intersect([
                  PingSlotDrSchema,
                  v.pipe(v.any(), v.description('The PingSlotDR value.')),
                ]),
                PingSlotFreq: v.intersect([
                  PingSlotFreqSchema,
                  v.pipe(v.any(), v.description('The PingSlotFreq value.')),
                ]),
                SupportsClassC: v.intersect([
                  SupportsClassCSchema,
                  v.pipe(v.any(), v.description('The SupportsClassC value.')),
                ]),
                ClassCTimeout: v.intersect([
                  ClassCTimeoutSchema,
                  v.pipe(v.any(), v.description('The ClassCTimeout value.')),
                ]),
                MacVersion: v.intersect([
                  MacVersionSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The MAC version (such as OTAA 1.1 or OTAA 1.0.3) to use with this device profile.',
                    ),
                  ),
                ]),
                RegParamsRevision: v.intersect([
                  RegParamsRevisionSchema,
                  v.pipe(v.any(), v.description('The version of regional parameters.')),
                ]),
                RxDelay1: v.intersect([
                  RxDelay1Schema,
                  v.pipe(v.any(), v.description('The RXDelay1 value.')),
                ]),
                RxDrOffset1: v.intersect([
                  RxDrOffset1Schema,
                  v.pipe(v.any(), v.description('The RXDROffset1 value.')),
                ]),
                RxDataRate2: v.intersect([
                  RxDataRate2Schema,
                  v.pipe(v.any(), v.description('The RXDataRate2 value.')),
                ]),
                RxFreq2: v.intersect([
                  RxFreq2Schema,
                  v.pipe(v.any(), v.description('The RXFreq2 value.')),
                ]),
                FactoryPresetFreqsList: v.intersect([
                  FactoryPresetFreqsListSchema,
                  v.pipe(
                    v.any(),
                    v.description('The list of values that make up the FactoryPresetFreqs value.'),
                  ),
                ]),
                MaxEirp: v.intersect([
                  MaxEirpSchema,
                  v.pipe(v.any(), v.description('The MaxEIRP value.')),
                ]),
                MaxDutyCycle: v.intersect([
                  MaxDutyCycleSchema,
                  v.pipe(v.any(), v.description('The MaxDutyCycle value.')),
                ]),
                RfRegion: v.intersect([
                  RfRegionSchema,
                  v.pipe(v.any(), v.description('The frequency band (RFRegion) value.')),
                ]),
                SupportsJoin: v.intersect([
                  SupportsJoinSchema,
                  v.pipe(v.any(), v.description('The SupportsJoin value.')),
                ]),
                Supports32BitFCnt: v.intersect([
                  Supports32BitFCntSchema,
                  v.pipe(v.any(), v.description('The Supports32BitFCnt value.')),
                ]),
              }),
            ),
            v.description('LoRaWANDeviceProfile object.'),
          ),
          Tags: v.pipe(
            v.pipe(v.array(TagSchema), v.minLength(0), v.maxLength(200)),
            v.description(
              'The tag to attach to the specified resource. Tags are metadata that you can use to manage a resource.',
            ),
          ),
          ClientRequestToken: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^[a-zA-Z0-9-_]+$/),
              v.minCodePoints(1),
              v.maxCodePoints(64),
            ),
            v.description(
              'Each resource must have a unique client request token. If you try to create a new resource with the same token as a resource that already exists, an exception occurs. If you omit this value, AWS SDKs will automatically generate a unique client request.',
            ),
          ),
          Sidewalk: v.pipe(
            v.partial(v.object({})),
            v.description('Sidewalk object for creating a device profile.'),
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
    validator('param', v.object({ Id: v.pipe(v.string(), v.maxCodePoints(256)) })),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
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
    validator('param', v.object({ Id: v.pipe(v.string(), v.maxCodePoints(256)) })),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
