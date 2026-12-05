import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ConnectedDevicesResponseSchema,
  DefaultErrorResponseEntitySchema,
  DeviceStatusResponseSchema,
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

export const merchantsHandler = new Hono()
  .get(
    '/merchants/:merchantAccount/connectedDevices',
    describeRoute({
      tags: ['Cloud endpoints and connection'],
      summary: 'Get a list of connected devices',
      description:
        'Get a list of payment terminals or SDK installation IDs (in a Mobile solution) belonging to the specified merchant account that have an active cloud connection.  The `store` query parameter limits the list of devices to those belonging to a specific store under the specified merchant account. \n\nTo make this request, your API credential must have the following [role](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n\n\n* **Cloud Device API role**',
      operationId: 'get-merchants-merchantAccount-connectedDevices',
      responses: {
        '200': {
          description: 'OK - the request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ConnectedDevicesResponseSchema)),
              examples: {
                'connected-devices-for-merchant-200': {
                  summary: 'List of connected devices for a merchant',
                  description:
                    'The response returned when querying for list of connected devices for the merchant account',
                  value: {
                    uniqueDeviceIds: [
                      'S1F2-000158215131748',
                      'S1F2-000158215131749',
                      'S1F2-000158215131750',
                      'M400-401972710',
                      'M400-401972715',
                      'M400-401972720',
                    ],
                  },
                },
              },
            },
          },
        },
        '308': {
          description: 'Redirection - the resource is located in a different region',
          headers: {
            Location: {
              description: 'The URL to redirect the request to the correct region.',
              style: 'simple',
              explode: false,
              schema: { format: 'uri' },
            },
          },
        },
        '401': {
          description: 'Unauthorized - Authentication required.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
              examples: {
                'connected-devices-for-merchant-401': {
                  summary: 'Unauthorized',
                  description: 'Authentication failed.',
                  value: {
                    type: 'https://docs.adyen.com/errors/unauthorized',
                    title: 'Unauthorized',
                    status: 401,
                    errorCode: '00_401',
                  },
                },
              },
            },
          },
        },
        '403': {
          description: 'Forbidden - insufficient permissions to process the request.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
              examples: {
                'connected-devices-for-merchant-403': {
                  summary: 'Forbidden',
                  description:
                    "Most commonly happens when user does not have sufficient roles or doesn't own requested resource.",
                  value: {
                    type: 'https://docs.adyen.com/errors/forbidden',
                    errorCode: '00_403',
                    title: 'Forbidden',
                    detail: "User doesn't have access to all token policy resources",
                    requestId: 'd42c493b5176df89e51516c6060cc34c',
                    status: 403,
                  },
                },
              },
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ merchantAccount: Type.String() }))),
    validator('query', toStandardSchemaV1(Type.Object({ store: Type.Optional(Type.String()) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/merchants/:merchantAccount/devices/:deviceId/async',
    describeRoute({
      tags: ['Cloud endpoints and connection'],
      summary: 'Send a Terminal API request and receive an asynchronous response',
      description:
        'Sends a Terminal API request and receives the response asynchronously.\n\nThe request body is a JSON object containing a Terminal API request. For the structure, see the various request types under [Terminal API](https://docs.adyen.com/api-explorer/terminal-api/1/overview).\n\nA HTTP status code of **200 OK** is returned when the payment device is online and our backend has sent the request. The actual Terminal API response is returned as an event notification webhook to your event notification endpoint. See [Receiving an asynchronous result](https://docs.adyen.com/point-of-sale/design-your-integration/choose-your-architecture/cloud/#async).\n\nTo make this request, your API credential must have the following [role](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n\n\n* **Cloud Device API role**',
      operationId: 'post-merchants-merchantAccount-devices-deviceId-async',
      responses: {
        '200': {
          description: 'OK - the request has succeeded.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
        '308': {
          description: 'Redirection - the resource is located in a different region',
          headers: {
            Location: {
              description: 'The URL to redirect the request to the correct region.',
              style: 'simple',
              explode: false,
              schema: { format: 'uri' },
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ merchantAccount: Type.String(), deviceId: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(Type.String())),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/merchants/:merchantAccount/devices/:deviceId/status',
    describeRoute({
      tags: ['Cloud endpoints and connection'],
      summary: 'Get the connection status of a device',
      description:
        'Check if the specified payment terminal or SDK installation ID (in an IPP Mobile solution) has an active cloud connection.\n\nTo make this request, your API credential must have the following [role](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n\n\n* **Cloud Device API role**',
      operationId: 'get-merchants-merchantAccount-devices-deviceId-status',
      responses: {
        '200': {
          description: 'OK - the request has succeeded.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DeviceStatusResponseSchema)),
              examples: {
                'connected-device-status-200': {
                  summary: 'Connectivity status of a device',
                  description:
                    'The response returned when querying for the connection status of a device',
                  value: { deviceId: 'AMS1-000168242800763', status: 'ONLINE' },
                },
              },
            },
          },
        },
        '308': {
          description: 'Redirection - the resource is located in a different region',
          headers: {
            Location: {
              description: 'The URL to redirect the request to the correct region.',
              style: 'simple',
              explode: false,
              schema: { format: 'uri' },
            },
          },
        },
        '401': {
          description: 'Unauthorized - authentication required.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
              examples: {
                'connected-device-status-401': {
                  summary: 'Unauthorized',
                  description: 'Authentication failed.',
                  value: {
                    type: 'https://docs.adyen.com/errors/unauthorized',
                    title: 'Unauthorized',
                    status: 401,
                    errorCode: '00_401',
                  },
                },
              },
            },
          },
        },
        '403': {
          description: 'Forbidden - insufficient permissions to process the request.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
              examples: {
                'connected-device-status-403': {
                  summary: 'Forbidden',
                  description:
                    "Most commonly happens when user does not have sufficient roles or doesn't own requested resource.",
                  value: {
                    type: 'https://docs.adyen.com/errors/forbidden',
                    errorCode: '00_403',
                    title: 'Forbidden',
                    detail: "User doesn't have access to all token policy resources",
                    requestId: 'd42c493b5176df89e51516c6060cc34c',
                    status: 403,
                  },
                },
              },
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ merchantAccount: Type.String(), deviceId: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/merchants/:merchantAccount/devices/:deviceId/sync',
    describeRoute({
      tags: ['Cloud endpoints and connection'],
      summary: 'Send a Terminal API request and receive a synchronous response',
      description:
        'Sends a Terminal API request and receives the response synchronously.\n\nThe request body is a JSON object containing a Terminal API request. For the structure, see the various request types under [Terminal API](https://docs.adyen.com/api-explorer/terminal-api/1/overview).\n\nThe response returns a Terminal API response. See [Receiving a synchronous result](https://docs.adyen.com/point-of-sale/design-your-integration/choose-your-architecture/cloud/#sync).\n\nTo make this request, your API credential must have the following [role](https://docs.adyen.com/development-resources/api-credentials#api-permissions):\n\n\n* **Cloud Device API role**',
      operationId: 'post-merchants-merchantAccount-devices-deviceId-sync',
      responses: {
        '200': {
          description: 'OK - the request has succeeded.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
        '308': {
          description: 'Redirection - the resource is located in a different region',
          headers: {
            Location: {
              description: 'The URL to redirect the request to the correct region.',
              style: 'simple',
              explode: false,
              schema: { format: 'uri' },
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ merchantAccount: Type.String(), deviceId: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(Type.String())),
    (c) => { throw new Error('Not implemented') },
  )
