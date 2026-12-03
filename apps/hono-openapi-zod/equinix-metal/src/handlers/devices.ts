import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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

export const devicesHandler = new Hono()
  .get(
    '/devices/:id',
    describeRoute({
      description:
        'Type-specific options (such as facility for baremetal devices) will be included as part of the main data structure.\n                         State value can be one of: active inactive queued or provisioning',
      operationId: 'findDeviceById',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DeviceSchema) } },
          description: 'ok',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'unauthorized',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'forbidden',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'not found',
        },
      },
      summary: 'Retrieve a device',
      tags: ['Devices'],
    }),
    validator('param', z.object({ id: z.uuid() })),
    validator(
      'query',
      z.object({
        include: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        exclude: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(DeviceSchema) } },
          description: 'ok',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'unauthorized',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'forbidden',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'not found',
        },
        '422': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'unprocessable entity',
        },
      },
      summary: 'Update the device',
      tags: ['Devices'],
    }),
    validator('param', z.object({ id: z.uuid() })),
    validator(
      'query',
      z.object({
        include: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        exclude: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    validator('json', DeviceUpdateInputSchema),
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
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'unauthorized',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'forbidden',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'not found',
        },
        '422': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'unprocessable entity',
        },
      },
      summary: 'Delete the device',
      tags: ['Devices'],
    }),
    validator('param', z.object({ id: z.uuid() })),
    validator('query', z.object({ force_delete: z.stringbool().exactOptional() })),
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
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'not found',
        },
        '422': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'unprocessable entity',
        },
      },
      summary: 'Perform an action',
      tags: ['Devices'],
    }),
    validator('param', z.object({ id: z.uuid() })),
    validator('json', DeviceActionInputSchema),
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
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'forbidden',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'not found',
        },
      },
      summary: 'Retrieve an instance bandwidth',
      tags: ['Devices'],
    }),
    validator('param', z.object({ id: z.uuid() })),
    validator('query', z.object({ from: z.string(), until: z.string() })),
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
          content: { 'application/json': { schema: resolver(BgpSessionNeighborsSchema) } },
          description: 'ok',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'unauthorized',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'forbidden',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'not found',
        },
      },
      summary: 'Retrieve BGP neighbor data for this device',
      tags: ['Devices'],
    }),
    validator('param', z.object({ id: z.uuid() })),
    validator(
      'query',
      z.object({
        include: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(BgpSessionListSchema) } },
          description: 'ok',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'unauthorized',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'forbidden',
        },
      },
      summary: 'Retrieve all BGP sessions',
      tags: ['Devices'],
    }),
    validator('param', z.object({ id: z.uuid() })),
    validator(
      'query',
      z.object({
        include: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(BgpSessionSchema) } },
          description: 'created',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'unauthorized',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'forbidden',
        },
        '422': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'unprocessable entity',
        },
      },
      summary: 'Create a BGP session',
      tags: ['Devices'],
    }),
    validator('param', z.object({ id: z.uuid() })),
    validator(
      'query',
      z.object({
        include: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    validator('json', BGPSessionInputSchema),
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
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'unauthorized',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'forbidden',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'not found',
        },
      },
      summary: 'Retrieve the custom metadata of an instance',
      tags: ['Devices'],
    }),
    validator('param', z.object({ id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:id/diagnostics/screenshot',
    describeRoute({
      description: 'Capture a screenshot from the device, if supported, via the BMC.',
      operationId: 'captureScreenshot',
      responses: {
        '200': {
          content: { 'application/jpeg': { schema: resolver(z.file()) } },
          description: 'An image file',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'forbidden',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'not found',
        },
        '501': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'not implemented for device',
        },
      },
      tags: ['Console Log Details'],
    }),
    validator('param', z.object({ id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:id/diagnostics/health/rollup',
    describeRoute({
      description: 'Returns the health rollup status of the device.',
      operationId: 'getDeviceHealthRollup',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(DeviceHealthRollupSchema) } },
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
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: "Get Device's Health Status",
      tags: ['Devices'],
    }),
    validator('param', z.object({ id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:id/events',
    describeRoute({
      description: 'Returns a list of events pertaining to a specific device',
      operationId: 'findDeviceEvents',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(EventListSchema) } },
          description: 'ok',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'unauthorized',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'forbidden',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'not found',
        },
      },
      summary: "Retrieve device's events",
      tags: ['Events'],
    }),
    validator('param', z.object({ id: z.uuid() })),
    validator(
      'query',
      z.object({
        include: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        exclude: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(100000),
          )
          .default(1)
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(1000),
          )
          .default(10)
          .exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(FirmwareSetResponseSchema) } },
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
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Internal Server Error',
        },
      },
      summary: "Get Device's associated Firmware Set",
      tags: ['Devices'],
    }),
    validator('param', z.object({ id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:id/ips',
    describeRoute({
      description: 'Returns all ip assignments for a device.',
      operationId: 'findIPAssignments',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(IPAssignmentListSchema) } },
          description: 'ok',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'not found',
        },
      },
      summary: 'Retrieve all ip assignments',
      tags: ['Devices'],
    }),
    validator('param', z.object({ id: z.uuid() })),
    validator(
      'query',
      z.object({
        include: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        exclude: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(IPAssignmentSchema) } },
          description: 'created',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'not found',
        },
        '422': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'unprocessable entity',
        },
      },
      summary: 'Create an ip assignment',
      tags: ['Devices'],
    }),
    validator('param', z.object({ id: z.uuid() })),
    validator(
      'query',
      z.object({
        include: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        exclude: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    validator('json', IPAssignmentInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:id/metadata',
    describeRoute({
      description: 'Retrieve device metadata',
      operationId: 'findDeviceMetadataByID',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(MetadataSchema) } },
          description: 'ok',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'not found',
        },
        '422': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'unprocessable entity',
        },
      },
      summary: 'Retrieve metadata',
      tags: ['Devices'],
    }),
    validator('param', z.object({ id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/devices/:id/ssh-keys',
    describeRoute({
      description: "Returns a collection of the device's ssh keys.",
      operationId: 'findDeviceSSHKeys',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SSHKeyListSchema) } },
          description: 'ok',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'unauthorized',
        },
      },
      summary: "Retrieve a device's ssh keys",
      tags: ['SSHKeys'],
    }),
    validator('param', z.object({ id: z.uuid() })),
    validator(
      'query',
      z.object({
        'Search string': z.string().exactOptional(),
        include: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'unauthorized',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'forbidden',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'not found',
        },
      },
      summary: 'Retrieve device traffic',
      tags: ['Devices'],
    }),
    validator('param', z.object({ id: z.uuid() })),
    validator(
      'query',
      z.object({
        direction: FindTrafficDirectionParameterSchema,
        interval: FindTrafficIntervalParameterSchema.exactOptional(),
        bucket: FindTrafficBucketParameterSchema.exactOptional(),
        timeframe: FindTrafficTimeframeParameterSchema.exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(DeviceUsageListSchema) } },
          description: 'ok',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'not found',
        },
      },
      summary: 'Retrieve all usages for device',
      tags: ['Usages'],
    }),
    validator('param', z.object({ id: z.uuid() })),
    validator(
      'query',
      z.object({
        'created[after]': z.string().exactOptional(),
        'created[before]': z.string().exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(UserdataSchema) } },
          description: 'ok',
        },
        '401': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'unauthorized',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'not found',
        },
        '422': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'unprocessable entity',
        },
      },
      summary: 'Retrieve userdata',
      tags: ['Devices'],
    }),
    validator('param', z.object({ id: z.uuid() })),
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
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'unauthorized',
        },
        '403': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'forbidden',
        },
        '404': {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'not found',
        },
      },
      summary: 'Retrieve the custom metadata of an IP Assignment',
      tags: ['Devices'],
    }),
    validator('param', z.object({ instance_id: z.uuid(), id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
