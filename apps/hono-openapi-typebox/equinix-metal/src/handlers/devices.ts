import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  BGPSessionInputSchema,
  BgpSessionSchema,
  BgpSessionListSchema,
  BgpSessionNeighborsSchema,
  DeviceSchema,
  DeviceHealthRollupSchema,
  DeviceUpdateInputSchema,
  DeviceUsageListSchema,
  ErrorSchema,
  EventListSchema,
  FirmwareSetResponseSchema,
  IPAssignmentSchema,
  IPAssignmentInputSchema,
  IPAssignmentListSchema,
  MetadataSchema,
  SSHKeyListSchema,
  UserdataSchema,
  DeviceActionInputSchema,
  FindTrafficDirectionParameterSchema,
  FindTrafficIntervalParameterSchema,
  FindTrafficBucketParameterSchema,
  FindTrafficTimeframeParameterSchema,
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

export const devicesHandler = new Hono()
  .get(
    '/devices/:id',
    describeRoute({
      description:
        'Type-specific options (such as facility for baremetal devices) will be included as part of the main data structure.\n                         State value can be one of: active inactive queued or provisioning',
      operationId: 'findDeviceById',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(DeviceSchema)) } },
          description: 'ok',
        },
        '401': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'unauthorized',
        },
        '403': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'forbidden',
        },
        '404': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'not found',
        },
      },
      summary: 'Retrieve a device',
      tags: ['Devices'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          include: Type.Optional(Type.Array(Type.String())),
          exclude: Type.Optional(Type.Array(Type.String())),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/devices/:id',
    describeRoute({
      description: 'Updates the device.',
      operationId: 'updateDevice',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(DeviceSchema)) } },
          description: 'ok',
        },
        '401': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'unauthorized',
        },
        '403': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'forbidden',
        },
        '404': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'not found',
        },
        '422': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'unprocessable entity',
        },
      },
      summary: 'Update the device',
      tags: ['Devices'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          include: Type.Optional(Type.Array(Type.String())),
          exclude: Type.Optional(Type.Array(Type.String())),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(DeviceUpdateInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/devices/:id',
    describeRoute({
      description: 'Deletes a device and deprovisions it in our datacenter.',
      operationId: 'deleteDevice',
      responses: {
        '204': { description: 'no content' },
        '401': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'unauthorized',
        },
        '403': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'forbidden',
        },
        '404': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'not found',
        },
        '422': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'unprocessable entity',
        },
      },
      summary: 'Delete the device',
      tags: ['Devices'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          force_delete: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/devices/:id/actions',
    describeRoute({
      description:
        'Performs an action for the given device.  Possible actions include: power_on, power_off, reboot, reinstall, and rescue (reboot the device into rescue OS.)',
      operationId: 'performAction',
      responses: {
        '202': { description: 'accepted' },
        '401': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'not found',
        },
        '422': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'unprocessable entity',
        },
      },
      summary: 'Perform an action',
      tags: ['Devices'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    validator('json', toStandardSchemaV1(DeviceActionInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:id/bandwidth',
    describeRoute({
      description: 'Retrieve an instance bandwidth for a given period of time.',
      operationId: 'findInstanceBandwidth',
      responses: {
        '200': { description: 'ok' },
        '403': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'forbidden',
        },
        '404': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'not found',
        },
      },
      summary: 'Retrieve an instance bandwidth',
      tags: ['Devices'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ from: Type.String(), until: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:id/bgp/neighbors',
    describeRoute({
      description:
        'Provides a summary of the BGP neighbor data associated to the BGP sessions for this device.',
      operationId: 'getBgpNeighborData',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BgpSessionNeighborsSchema)) },
          },
          description: 'ok',
        },
        '401': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'unauthorized',
        },
        '403': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'forbidden',
        },
        '404': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'not found',
        },
      },
      summary: 'Retrieve BGP neighbor data for this device',
      tags: ['Devices'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ include: Type.Optional(Type.Array(Type.String())) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:id/bgp/sessions',
    describeRoute({
      description: 'Provides a listing of available BGP sessions for the device.',
      operationId: 'findBgpSessions',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BgpSessionListSchema)) },
          },
          description: 'ok',
        },
        '401': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'unauthorized',
        },
        '403': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'forbidden',
        },
      },
      summary: 'Retrieve all BGP sessions',
      tags: ['Devices'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ include: Type.Optional(Type.Array(Type.String())) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/devices/:id/bgp/sessions',
    describeRoute({
      description: 'Creates a BGP session.',
      operationId: 'createBgpSession',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BgpSessionSchema)) },
          },
          description: 'created',
        },
        '401': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'unauthorized',
        },
        '403': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'forbidden',
        },
        '422': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'unprocessable entity',
        },
      },
      summary: 'Create a BGP session',
      tags: ['Devices'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ include: Type.Optional(Type.Array(Type.String())) })),
    ),
    validator('json', toStandardSchemaV1(BGPSessionInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:id/customdata',
    describeRoute({
      description: 'Provides the custom metadata stored for this instance in json format',
      operationId: 'findDeviceCustomdata',
      responses: {
        '200': { description: 'ok' },
        '401': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'unauthorized',
        },
        '403': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'forbidden',
        },
        '404': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'not found',
        },
      },
      summary: 'Retrieve the custom metadata of an instance',
      tags: ['Devices'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:id/diagnostics/screenshot',
    describeRoute({
      description: 'Capture a screenshot from the device, if supported, via the BMC.',
      operationId: 'captureScreenshot',
      responses: {
        '200': {
          content: { 'application/jpeg': { schema: resolver(toStandardSchemaV1(Type.String())) } },
          description: 'An image file',
        },
        '403': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'forbidden',
        },
        '404': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'not found',
        },
        '501': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'not implemented for device',
        },
      },
      tags: ['Console Log Details'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:id/diagnostics/health/rollup',
    describeRoute({
      description: 'Returns the health rollup status of the device.',
      operationId: 'getDeviceHealthRollup',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DeviceHealthRollupSchema)) },
          },
          description: 'Successful operation',
        },
        '401': {
          description:
            'Error responses are included with 4xx and 5xx HTTP responses from the API service. Either "error" or "errors" will be set.',
        },
        '404': {
          description:
            'Error responses are included with 4xx and 5xx HTTP responses from the API service. Either "error" or "errors" will be set.',
        },
        '500': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Internal Server Error',
        },
      },
      summary: "Get Device's Health Status",
      tags: ['Devices'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:id/events',
    describeRoute({
      description: 'Returns a list of events pertaining to a specific device',
      operationId: 'findDeviceEvents',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(EventListSchema)) },
          },
          description: 'ok',
        },
        '401': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'unauthorized',
        },
        '403': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'forbidden',
        },
        '404': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'not found',
        },
      },
      summary: "Retrieve device's events",
      tags: ['Events'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          include: Type.Optional(Type.Array(Type.String())),
          exclude: Type.Optional(Type.Array(Type.String())),
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100000,
                () => 'must be <= 100000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          per_page: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:id/firmware-sets',
    describeRoute({
      description:
        'Returns the firmware set associated with the device. If a custom firmware set is associated with the device, then it is returned. Otherwise, if a default firmware set is available it is returned.',
      operationId: 'getDeviceFirmwareSets',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(FirmwareSetResponseSchema)) },
          },
          description: 'Successful operation',
        },
        '401': {
          description:
            'Error responses are included with 4xx and 5xx HTTP responses from the API service. Either "error" or "errors" will be set.',
        },
        '404': {
          description:
            'Error responses are included with 4xx and 5xx HTTP responses from the API service. Either "error" or "errors" will be set.',
        },
        '500': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Internal Server Error',
        },
      },
      summary: "Get Device's associated Firmware Set",
      tags: ['Devices'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:id/ips',
    describeRoute({
      description: 'Returns all ip assignments for a device.',
      operationId: 'findIPAssignments',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(IPAssignmentListSchema)) },
          },
          description: 'ok',
        },
        '401': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'not found',
        },
      },
      summary: 'Retrieve all ip assignments',
      tags: ['Devices'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          include: Type.Optional(Type.Array(Type.String())),
          exclude: Type.Optional(Type.Array(Type.String())),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/devices/:id/ips',
    describeRoute({
      description: 'Creates an ip assignment for a device.',
      operationId: 'createIPAssignment',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(IPAssignmentSchema)) },
          },
          description: 'created',
        },
        '401': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'not found',
        },
        '422': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'unprocessable entity',
        },
      },
      summary: 'Create an ip assignment',
      tags: ['Devices'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          include: Type.Optional(Type.Array(Type.String())),
          exclude: Type.Optional(Type.Array(Type.String())),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(IPAssignmentInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:id/metadata',
    describeRoute({
      description: 'Retrieve device metadata',
      operationId: 'findDeviceMetadataByID',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(MetadataSchema)) } },
          description: 'ok',
        },
        '401': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'not found',
        },
        '422': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'unprocessable entity',
        },
      },
      summary: 'Retrieve metadata',
      tags: ['Devices'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:id/ssh-keys',
    describeRoute({
      description: "Returns a collection of the device's ssh keys.",
      operationId: 'findDeviceSSHKeys',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(SSHKeyListSchema)) },
          },
          description: 'ok',
        },
        '401': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'unauthorized',
        },
      },
      summary: "Retrieve a device's ssh keys",
      tags: ['SSHKeys'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          'Search string': Type.Optional(Type.String()),
          include: Type.Optional(Type.Array(Type.String())),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:id/traffic',
    describeRoute({
      description: 'Returns traffic for a specific device.',
      operationId: 'findTraffic',
      responses: {
        '200': { description: 'ok' },
        '401': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'unauthorized',
        },
        '403': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'forbidden',
        },
        '404': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'not found',
        },
      },
      summary: 'Retrieve device traffic',
      tags: ['Devices'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          direction: FindTrafficDirectionParameterSchema,
          interval: Type.Optional(FindTrafficIntervalParameterSchema),
          bucket: Type.Optional(FindTrafficBucketParameterSchema),
          timeframe: Type.Optional(FindTrafficTimeframeParameterSchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:id/usages',
    describeRoute({
      description: 'Returns all usages for a device.',
      operationId: 'findDeviceUsages',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DeviceUsageListSchema)) },
          },
          description: 'ok',
        },
        '401': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'not found',
        },
      },
      summary: 'Retrieve all usages for device',
      tags: ['Usages'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          'created[after]': Type.Optional(Type.String()),
          'created[before]': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:id/userdata',
    describeRoute({
      description: 'Retrieve device userdata',
      operationId: 'findDeviceUserdataByID',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(UserdataSchema)) } },
          description: 'ok',
        },
        '401': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'not found',
        },
        '422': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'unprocessable entity',
        },
      },
      summary: 'Retrieve userdata',
      tags: ['Devices'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:instance_id/ips/:id/customdata',
    describeRoute({
      description: 'Provides the custom metadata stored for this IP Assignment in json format',
      operationId: 'findIPAssignmentCustomdata',
      responses: {
        '200': { description: 'ok' },
        '401': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'unauthorized',
        },
        '403': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'forbidden',
        },
        '404': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'not found',
        },
      },
      summary: 'Retrieve the custom metadata of an IP Assignment',
      tags: ['Devices'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          instance_id: Type.String({ format: 'uuid' }),
          id: Type.String({ format: 'uuid' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
