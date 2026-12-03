import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  InvalidParameterExceptionSchema,
  DependencyExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ConfigIdResponseSchema,
  AntennaDownlinkConfigSchema,
  AntennaDownlinkDemodDecodeConfigSchema,
  AntennaUplinkConfigSchema,
  DataflowEndpointConfigSchema,
  S3RecordingConfigSchema,
  TrackingConfigSchema,
  UplinkEchoConfigSchema,
  StringSchema,
  ResourceLimitExceededExceptionSchema,
  GetConfigResponseSchema,
  ListConfigsResponseSchema,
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

export const configHandler = new Hono()
  .get(
    '/config',
    describeRoute({
      operationId: 'ListConfigs',
      description: 'Returns a list of <code>Config</code> objects.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ListConfigsResponseSchema)) },
          },
        },
        '480': {
          description: 'InvalidParameterException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidParameterExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'DependencyException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DependencyExceptionSchema)) },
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
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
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
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          nextToken: Type.Optional(
            Type.String({ pattern: '^[A-Za-z0-9-/+_.=]+$', minLength: 3, maxLength: 1000 }),
          ),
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
    '/config',
    describeRoute({
      operationId: 'CreateConfig',
      description:
        '<p>Creates a <code>Config</code> with the specified <code>configData</code> parameters.</p> <p>Only one type of <code>configData</code> can be specified.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConfigIdResponseSchema)) },
          },
        },
        '480': {
          description: 'InvalidParameterException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidParameterExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'DependencyException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DependencyExceptionSchema)) },
          },
        },
        '482': {
          description: 'ResourceLimitExceededException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceLimitExceededExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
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
          configData: Type.Object(
            {
              antennaDownlinkConfig: Type.Optional(
                Type.Intersect([
                  AntennaDownlinkConfigSchema,
                  Type.Any({
                    description:
                      'Information about how AWS Ground Station should configure an antenna for downlink during a contact.',
                  }),
                ]),
              ),
              antennaDownlinkDemodDecodeConfig: Type.Optional(
                Type.Intersect([
                  AntennaDownlinkDemodDecodeConfigSchema,
                  Type.Any({
                    description:
                      'Information about how AWS Ground Station should conﬁgure an antenna for downlink demod decode during a contact.',
                  }),
                ]),
              ),
              antennaUplinkConfig: Type.Optional(
                Type.Intersect([
                  AntennaUplinkConfigSchema,
                  Type.Any({
                    description:
                      'Information about how AWS Ground Station should conﬁgure an antenna for uplink during a contact.',
                  }),
                ]),
              ),
              dataflowEndpointConfig: Type.Optional(
                Type.Intersect([
                  DataflowEndpointConfigSchema,
                  Type.Any({
                    description: 'Information about the dataflow endpoint <code>Config</code>.',
                  }),
                ]),
              ),
              s3RecordingConfig: Type.Optional(
                Type.Intersect([
                  S3RecordingConfigSchema,
                  Type.Any({
                    description: 'Information about an S3 recording <code>Config</code>.',
                  }),
                ]),
              ),
              trackingConfig: Type.Optional(
                Type.Intersect([
                  TrackingConfigSchema,
                  Type.Any({
                    description:
                      'Object that determines whether tracking should be used during a contact executed with this <code>Config</code> in the mission profile. ',
                  }),
                ]),
              ),
              uplinkEchoConfig: Type.Optional(
                Type.Intersect([
                  UplinkEchoConfigSchema,
                  Type.Any({
                    description:
                      '<p>Information about an uplink echo <code>Config</code>.</p> <p>Parameters from the <code>AntennaUplinkConfig</code>, corresponding to the specified <code>AntennaUplinkConfigArn</code>, are used when this <code>UplinkEchoConfig</code> is used in a contact.</p>',
                  }),
                ]),
              ),
            },
            {
              description:
                '<p>Object containing the parameters of a <code>Config</code>.</p> <p>See the subtype definitions for what each type of <code>Config</code> contains.</p>',
            },
          ),
          name: Type.String({
            pattern: '^[ a-zA-Z0-9_:-]{1,256}$',
            minLength: 1,
            maxLength: 256,
            description: 'Name of a <code>Config</code>.',
          }),
          tags: Type.Optional(
            Type.Record(Type.String(), StringSchema, {
              description: 'Tags assigned to a <code>Config</code>.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/config/:configType/:configId',
    describeRoute({
      operationId: 'GetConfig',
      description:
        '<p>Returns <code>Config</code> information.</p> <p>Only one <code>Config</code> response can be returned.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GetConfigResponseSchema)) },
          },
        },
        '480': {
          description: 'InvalidParameterException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidParameterExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'DependencyException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DependencyExceptionSchema)) },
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
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          configId: Type.String({
            pattern: '^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$',
            minLength: 1,
            maxLength: 128,
          }),
          configType: Type.Union([
            Type.Literal('antenna-downlink'),
            Type.Literal('antenna-downlink-demod-decode'),
            Type.Literal('antenna-uplink'),
            Type.Literal('dataflow-endpoint'),
            Type.Literal('tracking'),
            Type.Literal('uplink-echo'),
            Type.Literal('s3-recording'),
          ]),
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
  .put(
    '/config/:configType/:configId',
    describeRoute({
      operationId: 'UpdateConfig',
      description:
        '<p>Updates the <code>Config</code> used when scheduling contacts.</p> <p>Updating a <code>Config</code> will not update the execution parameters for existing future contacts scheduled with this <code>Config</code>.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConfigIdResponseSchema)) },
          },
        },
        '480': {
          description: 'InvalidParameterException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidParameterExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'DependencyException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DependencyExceptionSchema)) },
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
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          configId: Type.String({
            pattern: '^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$',
            minLength: 1,
            maxLength: 128,
          }),
          configType: Type.Union([
            Type.Literal('antenna-downlink'),
            Type.Literal('antenna-downlink-demod-decode'),
            Type.Literal('antenna-uplink'),
            Type.Literal('dataflow-endpoint'),
            Type.Literal('tracking'),
            Type.Literal('uplink-echo'),
            Type.Literal('s3-recording'),
          ]),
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
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          configData: Type.Object(
            {
              antennaDownlinkConfig: Type.Optional(
                Type.Intersect([
                  AntennaDownlinkConfigSchema,
                  Type.Any({
                    description:
                      'Information about how AWS Ground Station should configure an antenna for downlink during a contact.',
                  }),
                ]),
              ),
              antennaDownlinkDemodDecodeConfig: Type.Optional(
                Type.Intersect([
                  AntennaDownlinkDemodDecodeConfigSchema,
                  Type.Any({
                    description:
                      'Information about how AWS Ground Station should conﬁgure an antenna for downlink demod decode during a contact.',
                  }),
                ]),
              ),
              antennaUplinkConfig: Type.Optional(
                Type.Intersect([
                  AntennaUplinkConfigSchema,
                  Type.Any({
                    description:
                      'Information about how AWS Ground Station should conﬁgure an antenna for uplink during a contact.',
                  }),
                ]),
              ),
              dataflowEndpointConfig: Type.Optional(
                Type.Intersect([
                  DataflowEndpointConfigSchema,
                  Type.Any({
                    description: 'Information about the dataflow endpoint <code>Config</code>.',
                  }),
                ]),
              ),
              s3RecordingConfig: Type.Optional(
                Type.Intersect([
                  S3RecordingConfigSchema,
                  Type.Any({
                    description: 'Information about an S3 recording <code>Config</code>.',
                  }),
                ]),
              ),
              trackingConfig: Type.Optional(
                Type.Intersect([
                  TrackingConfigSchema,
                  Type.Any({
                    description:
                      'Object that determines whether tracking should be used during a contact executed with this <code>Config</code> in the mission profile. ',
                  }),
                ]),
              ),
              uplinkEchoConfig: Type.Optional(
                Type.Intersect([
                  UplinkEchoConfigSchema,
                  Type.Any({
                    description:
                      '<p>Information about an uplink echo <code>Config</code>.</p> <p>Parameters from the <code>AntennaUplinkConfig</code>, corresponding to the specified <code>AntennaUplinkConfigArn</code>, are used when this <code>UplinkEchoConfig</code> is used in a contact.</p>',
                  }),
                ]),
              ),
            },
            {
              description:
                '<p>Object containing the parameters of a <code>Config</code>.</p> <p>See the subtype definitions for what each type of <code>Config</code> contains.</p>',
            },
          ),
          name: Type.String({
            pattern: '^[ a-zA-Z0-9_:-]{1,256}$',
            minLength: 1,
            maxLength: 256,
            description: 'Name of a <code>Config</code>.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/config/:configType/:configId',
    describeRoute({
      operationId: 'DeleteConfig',
      description: 'Deletes a <code>Config</code>.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConfigIdResponseSchema)) },
          },
        },
        '480': {
          description: 'InvalidParameterException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidParameterExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'DependencyException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DependencyExceptionSchema)) },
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
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          configId: Type.String({
            pattern: '^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$',
            minLength: 1,
            maxLength: 128,
          }),
          configType: Type.Union([
            Type.Literal('antenna-downlink'),
            Type.Literal('antenna-downlink-demod-decode'),
            Type.Literal('antenna-uplink'),
            Type.Literal('dataflow-endpoint'),
            Type.Literal('tracking'),
            Type.Literal('uplink-echo'),
            Type.Literal('s3-recording'),
          ]),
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
