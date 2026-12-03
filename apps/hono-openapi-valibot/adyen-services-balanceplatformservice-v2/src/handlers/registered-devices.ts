import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  AssociationFinaliseRequestSchema,
  AssociationFinaliseResponseSchema,
  AssociationInitiateRequestSchema,
  AssociationInitiateResponseSchema,
  RegisterSCAFinalResponseSchema,
  RegisterSCARequestSchema,
  RegisterSCAResponseSchema,
  RestServiceErrorSchema,
  SearchRegisteredDevicesResponseSchema,
} from '../components'

export const registeredDevicesHandler = new Hono()
  .get(
    '/registeredDevices',
    describeRoute({
      tags: ['Manage SCA devices'],
      summary: 'Get a list of registered SCA devices',
      description:
        'Get a paginated list of the SCA devices you have currently registered for a specific payment instrument.',
      operationId: 'get-registeredDevices',
      responses: {
        '200': {
          description: 'OK - the request has succeeded.',
          content: {
            'application/json': { schema: resolver(SearchRegisteredDevicesResponseSchema) },
          },
        },
        '400': {
          description: 'Bad Request - a problem reading or understanding the request.',
          content: {
            'application/json': {
              schema: resolver(RestServiceErrorSchema),
              examples: { generic: { $ref: '#/components/examples/generic-400' } },
            },
          },
        },
        '401': {
          description: 'Unauthorized - authentication required.',
          content: {
            'application/json': {
              schema: resolver(RestServiceErrorSchema),
              examples: { generic: { $ref: '#/components/examples/generic-401' } },
            },
          },
        },
        '403': {
          description: 'Forbidden - insufficient permissions to process the request.',
          content: {
            'application/json': {
              schema: resolver(RestServiceErrorSchema),
              examples: { generic: { $ref: '#/components/examples/generic-403' } },
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity - a request validation error.',
          content: {
            'application/json': {
              schema: resolver(RestServiceErrorSchema),
              examples: { generic: { $ref: '#/components/examples/generic-422' } },
            },
          },
        },
        '500': {
          description: 'Internal Server Error - the server could not process the request.',
          content: {
            'application/json': {
              schema: resolver(RestServiceErrorSchema),
              examples: { generic: { $ref: '#/components/examples/generic-500' } },
            },
          },
        },
      },
      security: [{ clientKey: [] }, { BasicAuth: [] }, { ApiKeyAuth: [] }],
    }),
    validator(
      'query',
      v.object({
        paymentInstrumentId: v.string(),
        pageNumber: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        pageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/registeredDevices',
    describeRoute({
      tags: ['Manage SCA devices'],
      summary: 'Initiate the registration of an SCA device',
      description:
        "Initiates the registration of a user's device for Strong Customer Authentication (SCA). You can register SCA devices for [business accounts](https://docs.adyen.com/platforms/business-accounts/sca/register-devices) or [Adyen-issued cards](https://docs.adyen.com/issuing/3d-secure/oob-auth-sdk/register-devices).\n\nFor a successful request, the device must be eligible for SCA.",
      operationId: 'post-registeredDevices',
      responses: {
        '200': {
          description: 'OK - the request has succeeded.',
          content: { 'application/json': { schema: resolver(RegisterSCAResponseSchema) } },
        },
        '400': {
          description: 'Bad Request - a problem reading or understanding the request.',
          content: {
            'application/json': {
              schema: resolver(RestServiceErrorSchema),
              examples: { generic: { $ref: '#/components/examples/generic-400' } },
            },
          },
        },
        '401': {
          description: 'Unauthorized - authentication required.',
          content: {
            'application/json': {
              schema: resolver(RestServiceErrorSchema),
              examples: { generic: { $ref: '#/components/examples/generic-401' } },
            },
          },
        },
        '403': {
          description: 'Forbidden - insufficient permissions to process the request.',
          content: {
            'application/json': {
              schema: resolver(RestServiceErrorSchema),
              examples: { generic: { $ref: '#/components/examples/generic-403' } },
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity - a request validation error.',
          content: {
            'application/json': {
              schema: resolver(RestServiceErrorSchema),
              examples: { generic: { $ref: '#/components/examples/generic-422' } },
            },
          },
        },
        '500': {
          description: 'Internal Server Error - the server could not process the request.',
          content: {
            'application/json': {
              schema: resolver(RestServiceErrorSchema),
              examples: { generic: { $ref: '#/components/examples/generic-500' } },
            },
          },
        },
      },
      security: [{ clientKey: [] }, { BasicAuth: [] }, { ApiKeyAuth: [] }],
    }),
    validator('json', RegisterSCARequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/registeredDevices/:deviceId/associations',
    describeRoute({
      tags: ['Manage SCA devices'],
      summary: 'Initiate an association between an SCA device and a resource',
      description:
        "Initiates an association between a user's registered SCA device and an Adyen resource. For example, you can associate an SCA device with additional [business accounts](https://docs.adyen.com/platforms/business-accounts/sca/register-devices) or [Adyen-issued cards](https://docs.adyen.com/issuing/3d-secure/oob-auth-sdk/register-devices).",
      operationId: 'post-registeredDevices-deviceId-associations',
      responses: {
        '200': {
          description: 'OK - the request has succeeded.',
          content: { 'application/json': { schema: resolver(AssociationInitiateResponseSchema) } },
        },
        '400': {
          description: 'Bad Request - a problem reading or understanding the request.',
          content: {
            'application/json': {
              schema: resolver(RestServiceErrorSchema),
              examples: { generic: { $ref: '#/components/examples/generic-400' } },
            },
          },
        },
        '401': {
          description: 'Unauthorized - authentication required.',
          content: {
            'application/json': {
              schema: resolver(RestServiceErrorSchema),
              examples: { generic: { $ref: '#/components/examples/generic-401' } },
            },
          },
        },
        '403': {
          description: 'Forbidden - insufficient permissions to process the request.',
          content: {
            'application/json': {
              schema: resolver(RestServiceErrorSchema),
              examples: { generic: { $ref: '#/components/examples/generic-403' } },
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity - a request validation error.',
          content: {
            'application/json': {
              schema: resolver(RestServiceErrorSchema),
              examples: { generic: { $ref: '#/components/examples/generic-422' } },
            },
          },
        },
        '500': {
          description: 'Internal Server Error - the server could not process the request.',
          content: {
            'application/json': {
              schema: resolver(RestServiceErrorSchema),
              examples: { generic: { $ref: '#/components/examples/generic-500' } },
            },
          },
        },
      },
      security: [{ clientKey: [] }, { BasicAuth: [] }, { ApiKeyAuth: [] }],
    }),
    validator('param', v.object({ deviceId: v.string() })),
    validator('json', AssociationInitiateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/registeredDevices/:deviceId/associations',
    describeRoute({
      tags: ['Manage SCA devices'],
      summary: 'Complete an association between an SCA device and a resource',
      description:
        "Completes an association between a user's registered SCA device and an Adyen resource. For example, you can associate an SCA device with additional [business accounts](https://docs.adyen.com/platforms/business-accounts/sca/register-devices) or [Adyen-issued cards](https://docs.adyen.com/issuing/3d-secure/oob-auth-sdk/register-devices).\n\nTo complete the association, this endpoint validates the authentication data of the registered device.",
      operationId: 'patch-registeredDevices-deviceId-associations',
      responses: {
        '200': {
          description: 'OK - the request has succeeded.',
          content: { 'application/json': { schema: resolver(AssociationFinaliseResponseSchema) } },
        },
        '400': {
          description: 'Bad Request - a problem reading or understanding the request.',
          content: {
            'application/json': {
              schema: resolver(RestServiceErrorSchema),
              examples: { generic: { $ref: '#/components/examples/generic-400' } },
            },
          },
        },
        '401': {
          description: 'Unauthorized - authentication required.',
          content: {
            'application/json': {
              schema: resolver(RestServiceErrorSchema),
              examples: { generic: { $ref: '#/components/examples/generic-401' } },
            },
          },
        },
        '403': {
          description: 'Forbidden - insufficient permissions to process the request.',
          content: {
            'application/json': {
              schema: resolver(RestServiceErrorSchema),
              examples: { generic: { $ref: '#/components/examples/generic-403' } },
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity - a request validation error.',
          content: {
            'application/json': {
              schema: resolver(RestServiceErrorSchema),
              examples: { generic: { $ref: '#/components/examples/generic-422' } },
            },
          },
        },
        '500': {
          description: 'Internal Server Error - the server could not process the request.',
          content: {
            'application/json': {
              schema: resolver(RestServiceErrorSchema),
              examples: { generic: { $ref: '#/components/examples/generic-500' } },
            },
          },
        },
      },
      security: [{ clientKey: [] }, { BasicAuth: [] }, { ApiKeyAuth: [] }],
    }),
    validator('param', v.object({ deviceId: v.string() })),
    validator('json', AssociationFinaliseRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/registeredDevices/:id',
    describeRoute({
      tags: ['Manage SCA devices'],
      summary: 'Delete a registration of an SCA device',
      description:
        'Deletes an SCA device from the list of registered devices of a specific payment instrument.',
      operationId: 'delete-registeredDevices-id',
      responses: {
        '204': {
          description:
            'No Content - look at the actual response code for the status of the request. ',
        },
        '400': {
          description: 'Bad Request - a problem reading or understanding the request.',
          content: {
            'application/json': {
              schema: resolver(RestServiceErrorSchema),
              examples: { generic: { $ref: '#/components/examples/generic-400' } },
            },
          },
        },
        '401': {
          description: 'Unauthorized - authentication required.',
          content: {
            'application/json': {
              schema: resolver(RestServiceErrorSchema),
              examples: { generic: { $ref: '#/components/examples/generic-401' } },
            },
          },
        },
        '403': {
          description: 'Forbidden - insufficient permissions to process the request.',
          content: {
            'application/json': {
              schema: resolver(RestServiceErrorSchema),
              examples: { generic: { $ref: '#/components/examples/generic-403' } },
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity - a request validation error.',
          content: {
            'application/json': {
              schema: resolver(RestServiceErrorSchema),
              examples: { generic: { $ref: '#/components/examples/generic-422' } },
            },
          },
        },
        '500': {
          description: 'Internal Server Error - the server could not process the request.',
          content: {
            'application/json': {
              schema: resolver(RestServiceErrorSchema),
              examples: { generic: { $ref: '#/components/examples/generic-500' } },
            },
          },
        },
      },
      security: [{ clientKey: [] }, { BasicAuth: [] }, { ApiKeyAuth: [] }],
    }),
    validator('param', v.object({ id: v.string() })),
    validator('query', v.object({ paymentInstrumentId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/registeredDevices/:id',
    describeRoute({
      tags: ['Manage SCA devices'],
      summary: 'Complete the registration of an SCA device',
      description:
        'Completes the registration of an SCA device by validating the authentication data of the device. You can register SCA devices for [business accounts](https://docs.adyen.com/platforms/business-accounts/sca) or [Adyen-issued cards](https://docs.adyen.com/issuing/3d-secure/oob-auth-sdk).\n\n',
      operationId: 'patch-registeredDevices-id',
      responses: {
        '200': {
          description: 'OK - the request has succeeded.',
          content: { 'application/json': { schema: resolver(RegisterSCAFinalResponseSchema) } },
        },
        '400': {
          description: 'Bad Request - a problem reading or understanding the request.',
          content: {
            'application/json': {
              schema: resolver(RestServiceErrorSchema),
              examples: { generic: { $ref: '#/components/examples/generic-400' } },
            },
          },
        },
        '401': {
          description: 'Unauthorized - authentication required.',
          content: {
            'application/json': {
              schema: resolver(RestServiceErrorSchema),
              examples: { generic: { $ref: '#/components/examples/generic-401' } },
            },
          },
        },
        '403': {
          description: 'Forbidden - insufficient permissions to process the request.',
          content: {
            'application/json': {
              schema: resolver(RestServiceErrorSchema),
              examples: { generic: { $ref: '#/components/examples/generic-403' } },
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity - a request validation error.',
          content: {
            'application/json': {
              schema: resolver(RestServiceErrorSchema),
              examples: { generic: { $ref: '#/components/examples/generic-422' } },
            },
          },
        },
        '500': {
          description: 'Internal Server Error - the server could not process the request.',
          content: {
            'application/json': {
              schema: resolver(RestServiceErrorSchema),
              examples: { generic: { $ref: '#/components/examples/generic-500' } },
            },
          },
        },
      },
      security: [{ clientKey: [] }, { BasicAuth: [] }, { ApiKeyAuth: [] }],
    }),
    validator('param', v.object({ id: v.string() })),
    validator('json', RegisterSCARequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
