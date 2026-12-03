import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  BeginScaDeviceRegistrationRequestSchema,
  BeginScaDeviceRegistrationResponseSchema,
  DefaultErrorResponseEntitySchema,
  FinishScaDeviceRegistrationRequestSchema,
  FinishScaDeviceRegistrationResponseSchema,
  SubmitScaAssociationRequestSchema,
  SubmitScaAssociationResponseSchema,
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

export const scaDevicesHandler = new Hono()
  .post(
    '/scaDevices',
    describeRoute({
      tags: ['SCA device management'],
      summary: 'Begin SCA device registration',
      description:
        'Begins the registration process for a new Strong Customer Authentication (SCA) device.',
      operationId: 'post-scaDevices',
      responses: {
        '201': {
          description:
            "Created - A device resource is created. The initial step of registration is complete, but the device isn't ready for use.",
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(BeginScaDeviceRegistrationResponseSchema)),
              examples: {
                'Begin SCA Device Registration Response': {
                  summary: 'Response for beginning SCA device registration.',
                  description:
                    'This response is returned after successfully initiating the SCA device registration process.',
                  value: {
                    scaDevice: {
                      id: 'BSDR42XV3223223S5N6CDQDGH53M8H',
                      name: 'My Device',
                      type: 'ios',
                    },
                    sdkInput:
                      'eyJjaGFsbGVuZ2UiOiJVWEZaTURONGNXWjZUVFExUlhWV2JuaEJPVzVzTm05cVVEUktUbFZtZGtrPSJ9',
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request - The request contains invalid input and fails validation.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            },
          },
        },
        '401': {
          description: 'Unauthorized - Authentication required.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            },
          },
        },
        '403': {
          description: 'Forbidden - Insufficient permissions to process the request.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            },
          },
        },
        '422': {
          description: 'Unprocessable entity - A request validation error.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            },
          },
        },
        '500': {
          description: 'Internal Server Error - The server could not process the request.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            },
          },
        },
      },
    }),
    validator('json', toStandardSchemaV1(BeginScaDeviceRegistrationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/scaDevices/:deviceId',
    describeRoute({
      tags: ['SCA device management'],
      summary: 'Delete an SCA device',
      description: 'Deletes a Strong Customer Authentication (SCA) device.',
      operationId: 'delete-scaDevices-deviceId',
      responses: {
        '204': { description: 'No Content - The device was deleted successfully.' },
        '400': {
          description: 'Bad Request - The request contains invalid input and fails validation.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            },
          },
        },
        '401': {
          description: 'Unauthorized - Authentication required.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            },
          },
        },
        '403': {
          description: 'Forbidden - Insufficient permissions to process the request.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            },
          },
        },
        '404': {
          description: 'Not Found - Device not found.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            },
          },
        },
        '422': {
          description: 'Unprocessable entity - A request validation error.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            },
          },
        },
        '500': {
          description: 'Internal Server Error - The server could not process the request.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ deviceId: Type.String({ minLength: 30, maxLength: 30 }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/scaDevices/:deviceId',
    describeRoute({
      tags: ['SCA device management'],
      summary: 'Finish registration process for a SCA device',
      description:
        'Finishes the registration process for a new Strong Customer Authentication (SCA) device.',
      operationId: 'patch-scaDevices-deviceId',
      responses: {
        '200': {
          description: 'OK - Device registration was completed successfully.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(FinishScaDeviceRegistrationResponseSchema)),
              examples: {
                'Finish SCA Device Registration Response': {
                  summary: 'Response for finishing SCA device registration.',
                  description:
                    'This response is returned after successfully completing the SCA device registration process.',
                  value: {
                    scaDevice: {
                      id: 'BSDR42XV3223223S5N6CDQDGH53M8H',
                      name: 'Device',
                      type: 'ios',
                    },
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request - The request contains invalid input and fails validation.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            },
          },
        },
        '401': {
          description: 'Unauthorized - Authentication required.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            },
          },
        },
        '403': {
          description: 'Forbidden - Insufficient permissions to process the request.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            },
          },
        },
        '404': {
          description: 'Not Found - Device not found.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            },
          },
        },
        '422': {
          description: 'Unprocessable entity - A request validation error.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            },
          },
        },
        '500': {
          description: 'Internal Server Error - The server could not process the request.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ deviceId: Type.String({ minLength: 30, maxLength: 30 }) })),
    ),
    validator('json', toStandardSchemaV1(FinishScaDeviceRegistrationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/scaDevices/:deviceId/scaAssociations',
    describeRoute({
      tags: ['SCA device management'],
      summary: 'Create a new SCA association for a device',
      description:
        'Creates an association between an SCA-enabled device and an entity, such as an account holder. This action does not guarantee the association is immediately ready for use; its status may be `pendingApproval` if the account holder has existing devices. If the entity is configured to allow only a single associated device and single-device replacement is enabled for your account, the new association immediately replaces the existing one: its status is `active` and the previously associated device is no longer associated.',
      operationId: 'post-scaDevices-deviceId-scaAssociations',
      responses: {
        '201': {
          description: 'Created - Association created.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(SubmitScaAssociationResponseSchema)),
              examples: {
                'Submit SCA Association Response': {
                  summary: 'Response for a new SCA association.',
                  description:
                    'This response is returned after successfully creating a new SCA association.',
                  value: {
                    scaAssociations: [
                      {
                        scaDeviceId: 'BSDR11111111111A1AAA1AAAAA1AA1',
                        entityType: 'accountHolder',
                        entityId: 'AH00000000000000000000001',
                        status: 'pendingApproval',
                      },
                    ],
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request - The request contains invalid input and fails validation.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            },
          },
        },
        '401': {
          description: 'Unauthorized - Authentication required.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            },
          },
        },
        '403': {
          description: 'Forbidden - Insufficient permissions to process the request.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            },
          },
        },
        '404': {
          description: 'Not Found - Device not found.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity - A request validation error.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            },
          },
        },
        '500': {
          description: 'Internal Server Error - The server could not process the request.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DefaultErrorResponseEntitySchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ deviceId: Type.String({ minLength: 30, maxLength: 30 }) })),
    ),
    validator('json', toStandardSchemaV1(SubmitScaAssociationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
