import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  DeviceSchema,
  DuoDeviceSchema,
  DuoDeviceRequestSchema,
  EmailDeviceSchema,
  EmailDeviceRequestSchema,
  GoogleEndpointDeviceSchema,
  GoogleEndpointDeviceRequestSchema,
  PaginatedDuoDeviceListSchema,
  PaginatedEmailDeviceListSchema,
  PaginatedGoogleEndpointDeviceListSchema,
  PaginatedSMSDeviceListSchema,
  PaginatedStaticDeviceListSchema,
  PaginatedTOTPDeviceListSchema,
  PaginatedWebAuthnDeviceListSchema,
  PatchedDuoDeviceRequestSchema,
  PatchedEmailDeviceRequestSchema,
  PatchedGoogleEndpointDeviceRequestSchema,
  PatchedSMSDeviceRequestSchema,
  PatchedStaticDeviceRequestSchema,
  PatchedTOTPDeviceRequestSchema,
  PatchedWebAuthnDeviceRequestSchema,
  SMSDeviceSchema,
  SMSDeviceRequestSchema,
  StaticDeviceSchema,
  StaticDeviceRequestSchema,
  TOTPDeviceSchema,
  TOTPDeviceRequestSchema,
  UsedBySchema,
  WebAuthnDeviceSchema,
  WebAuthnDeviceRequestSchema,
  GenericErrorResponseResponse,
  ValidationErrorResponseResponse,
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

export const authenticatorsHandler = new Hono()
  .get(
    '/authenticators/admin/all/',
    describeRoute({
      operationId: 'authenticators_admin_all_list',
      description: 'Get all devices for current user',
      tags: ['authenticators'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(DeviceSchema))) },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          user: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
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
    '/authenticators/admin/duo/',
    describeRoute({
      operationId: 'authenticators_admin_duo_list',
      description: 'Viewset for Duo authenticator devices (for admins)',
      tags: ['authenticators'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PaginatedDuoDeviceListSchema)),
            },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          name: Type.Optional(Type.String()),
          ordering: Type.Optional(Type.String()),
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          page_size: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          search: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/authenticators/admin/duo/',
    describeRoute({
      operationId: 'authenticators_admin_duo_create',
      description: 'Viewset for Duo authenticator devices (for admins)',
      tags: ['authenticators'],
      security: [{ authentik: [] }],
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DuoDeviceSchema)) },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('json', toStandardSchemaV1(DuoDeviceRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/authenticators/admin/duo/:id/',
    describeRoute({
      operationId: 'authenticators_admin_duo_retrieve',
      description: 'Viewset for Duo authenticator devices (for admins)',
      tags: ['authenticators'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DuoDeviceSchema)) },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/authenticators/admin/duo/:id/',
    describeRoute({
      operationId: 'authenticators_admin_duo_update',
      description: 'Viewset for Duo authenticator devices (for admins)',
      tags: ['authenticators'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DuoDeviceSchema)) },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(DuoDeviceRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/authenticators/admin/duo/:id/',
    describeRoute({
      operationId: 'authenticators_admin_duo_destroy',
      description: 'Viewset for Duo authenticator devices (for admins)',
      tags: ['authenticators'],
      security: [{ authentik: [] }],
      responses: {
        '204': { description: 'No response body' },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/authenticators/admin/duo/:id/',
    describeRoute({
      operationId: 'authenticators_admin_duo_partial_update',
      description: 'Viewset for Duo authenticator devices (for admins)',
      tags: ['authenticators'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DuoDeviceSchema)) },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(PatchedDuoDeviceRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/authenticators/admin/email/',
    describeRoute({
      operationId: 'authenticators_admin_email_list',
      description: 'Viewset for email authenticator devices (for admins)',
      tags: ['authenticators'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PaginatedEmailDeviceListSchema)),
            },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          name: Type.Optional(Type.String()),
          ordering: Type.Optional(Type.String()),
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          page_size: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          search: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/authenticators/admin/email/',
    describeRoute({
      operationId: 'authenticators_admin_email_create',
      description: 'Viewset for email authenticator devices (for admins)',
      tags: ['authenticators'],
      security: [{ authentik: [] }],
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(EmailDeviceSchema)) },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('json', toStandardSchemaV1(EmailDeviceRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/authenticators/admin/email/:id/',
    describeRoute({
      operationId: 'authenticators_admin_email_retrieve',
      description: 'Viewset for email authenticator devices (for admins)',
      tags: ['authenticators'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(EmailDeviceSchema)) },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/authenticators/admin/email/:id/',
    describeRoute({
      operationId: 'authenticators_admin_email_update',
      description: 'Viewset for email authenticator devices (for admins)',
      tags: ['authenticators'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(EmailDeviceSchema)) },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(EmailDeviceRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/authenticators/admin/email/:id/',
    describeRoute({
      operationId: 'authenticators_admin_email_destroy',
      description: 'Viewset for email authenticator devices (for admins)',
      tags: ['authenticators'],
      security: [{ authentik: [] }],
      responses: {
        '204': { description: 'No response body' },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/authenticators/admin/email/:id/',
    describeRoute({
      operationId: 'authenticators_admin_email_partial_update',
      description: 'Viewset for email authenticator devices (for admins)',
      tags: ['authenticators'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(EmailDeviceSchema)) },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(PatchedEmailDeviceRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/authenticators/admin/endpoint/',
    describeRoute({
      operationId: 'authenticators_admin_endpoint_list',
      description: 'Viewset for Endpoint authenticator devices (for admins)',
      tags: ['authenticators'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PaginatedGoogleEndpointDeviceListSchema)),
            },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          name: Type.Optional(Type.String()),
          ordering: Type.Optional(Type.String()),
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          page_size: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          search: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/authenticators/admin/endpoint/',
    describeRoute({
      operationId: 'authenticators_admin_endpoint_create',
      description: 'Viewset for Endpoint authenticator devices (for admins)',
      tags: ['authenticators'],
      security: [{ authentik: [] }],
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GoogleEndpointDeviceSchema)),
            },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('json', toStandardSchemaV1(GoogleEndpointDeviceRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/authenticators/admin/endpoint/:uuid/',
    describeRoute({
      operationId: 'authenticators_admin_endpoint_retrieve',
      description: 'Viewset for Endpoint authenticator devices (for admins)',
      tags: ['authenticators'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GoogleEndpointDeviceSchema)),
            },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ uuid: Type.String({ format: 'uuid' }) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/authenticators/admin/endpoint/:uuid/',
    describeRoute({
      operationId: 'authenticators_admin_endpoint_update',
      description: 'Viewset for Endpoint authenticator devices (for admins)',
      tags: ['authenticators'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GoogleEndpointDeviceSchema)),
            },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ uuid: Type.String({ format: 'uuid' }) }))),
    validator('json', toStandardSchemaV1(GoogleEndpointDeviceRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/authenticators/admin/endpoint/:uuid/',
    describeRoute({
      operationId: 'authenticators_admin_endpoint_destroy',
      description: 'Viewset for Endpoint authenticator devices (for admins)',
      tags: ['authenticators'],
      security: [{ authentik: [] }],
      responses: {
        '204': { description: 'No response body' },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ uuid: Type.String({ format: 'uuid' }) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/authenticators/admin/endpoint/:uuid/',
    describeRoute({
      operationId: 'authenticators_admin_endpoint_partial_update',
      description: 'Viewset for Endpoint authenticator devices (for admins)',
      tags: ['authenticators'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GoogleEndpointDeviceSchema)),
            },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ uuid: Type.String({ format: 'uuid' }) }))),
    validator('json', toStandardSchemaV1(PatchedGoogleEndpointDeviceRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/authenticators/admin/sms/',
    describeRoute({
      operationId: 'authenticators_admin_sms_list',
      description: 'Viewset for sms authenticator devices (for admins)',
      tags: ['authenticators'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PaginatedSMSDeviceListSchema)),
            },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          name: Type.Optional(Type.String()),
          ordering: Type.Optional(Type.String()),
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          page_size: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          search: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/authenticators/admin/sms/',
    describeRoute({
      operationId: 'authenticators_admin_sms_create',
      description: 'Viewset for sms authenticator devices (for admins)',
      tags: ['authenticators'],
      security: [{ authentik: [] }],
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(SMSDeviceSchema)) },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('json', toStandardSchemaV1(SMSDeviceRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/authenticators/admin/sms/:id/',
    describeRoute({
      operationId: 'authenticators_admin_sms_retrieve',
      description: 'Viewset for sms authenticator devices (for admins)',
      tags: ['authenticators'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(SMSDeviceSchema)) },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/authenticators/admin/sms/:id/',
    describeRoute({
      operationId: 'authenticators_admin_sms_update',
      description: 'Viewset for sms authenticator devices (for admins)',
      tags: ['authenticators'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(SMSDeviceSchema)) },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(SMSDeviceRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/authenticators/admin/sms/:id/',
    describeRoute({
      operationId: 'authenticators_admin_sms_destroy',
      description: 'Viewset for sms authenticator devices (for admins)',
      tags: ['authenticators'],
      security: [{ authentik: [] }],
      responses: {
        '204': { description: 'No response body' },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/authenticators/admin/sms/:id/',
    describeRoute({
      operationId: 'authenticators_admin_sms_partial_update',
      description: 'Viewset for sms authenticator devices (for admins)',
      tags: ['authenticators'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(SMSDeviceSchema)) },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(PatchedSMSDeviceRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/authenticators/admin/static/',
    describeRoute({
      operationId: 'authenticators_admin_static_list',
      description: 'Viewset for static authenticator devices (for admins)',
      tags: ['authenticators'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PaginatedStaticDeviceListSchema)),
            },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          name: Type.Optional(Type.String()),
          ordering: Type.Optional(Type.String()),
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          page_size: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          search: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/authenticators/admin/static/',
    describeRoute({
      operationId: 'authenticators_admin_static_create',
      description: 'Viewset for static authenticator devices (for admins)',
      tags: ['authenticators'],
      security: [{ authentik: [] }],
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(StaticDeviceSchema)) },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('json', toStandardSchemaV1(StaticDeviceRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/authenticators/admin/static/:id/',
    describeRoute({
      operationId: 'authenticators_admin_static_retrieve',
      description: 'Viewset for static authenticator devices (for admins)',
      tags: ['authenticators'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(StaticDeviceSchema)) },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/authenticators/admin/static/:id/',
    describeRoute({
      operationId: 'authenticators_admin_static_update',
      description: 'Viewset for static authenticator devices (for admins)',
      tags: ['authenticators'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(StaticDeviceSchema)) },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(StaticDeviceRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/authenticators/admin/static/:id/',
    describeRoute({
      operationId: 'authenticators_admin_static_destroy',
      description: 'Viewset for static authenticator devices (for admins)',
      tags: ['authenticators'],
      security: [{ authentik: [] }],
      responses: {
        '204': { description: 'No response body' },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/authenticators/admin/static/:id/',
    describeRoute({
      operationId: 'authenticators_admin_static_partial_update',
      description: 'Viewset for static authenticator devices (for admins)',
      tags: ['authenticators'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(StaticDeviceSchema)) },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(PatchedStaticDeviceRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/authenticators/admin/totp/',
    describeRoute({
      operationId: 'authenticators_admin_totp_list',
      description: 'Viewset for totp authenticator devices (for admins)',
      tags: ['authenticators'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PaginatedTOTPDeviceListSchema)),
            },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          name: Type.Optional(Type.String()),
          ordering: Type.Optional(Type.String()),
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          page_size: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          search: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/authenticators/admin/totp/',
    describeRoute({
      operationId: 'authenticators_admin_totp_create',
      description: 'Viewset for totp authenticator devices (for admins)',
      tags: ['authenticators'],
      security: [{ authentik: [] }],
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(TOTPDeviceSchema)) },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('json', toStandardSchemaV1(TOTPDeviceRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/authenticators/admin/totp/:id/',
    describeRoute({
      operationId: 'authenticators_admin_totp_retrieve',
      description: 'Viewset for totp authenticator devices (for admins)',
      tags: ['authenticators'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(TOTPDeviceSchema)) },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/authenticators/admin/totp/:id/',
    describeRoute({
      operationId: 'authenticators_admin_totp_update',
      description: 'Viewset for totp authenticator devices (for admins)',
      tags: ['authenticators'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(TOTPDeviceSchema)) },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(TOTPDeviceRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/authenticators/admin/totp/:id/',
    describeRoute({
      operationId: 'authenticators_admin_totp_destroy',
      description: 'Viewset for totp authenticator devices (for admins)',
      tags: ['authenticators'],
      security: [{ authentik: [] }],
      responses: {
        '204': { description: 'No response body' },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/authenticators/admin/totp/:id/',
    describeRoute({
      operationId: 'authenticators_admin_totp_partial_update',
      description: 'Viewset for totp authenticator devices (for admins)',
      tags: ['authenticators'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(TOTPDeviceSchema)) },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(PatchedTOTPDeviceRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/authenticators/admin/webauthn/',
    describeRoute({
      operationId: 'authenticators_admin_webauthn_list',
      description: 'Viewset for WebAuthn authenticator devices (for admins)',
      tags: ['authenticators'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PaginatedWebAuthnDeviceListSchema)),
            },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          name: Type.Optional(Type.String()),
          ordering: Type.Optional(Type.String()),
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          page_size: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          search: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/authenticators/admin/webauthn/',
    describeRoute({
      operationId: 'authenticators_admin_webauthn_create',
      description: 'Viewset for WebAuthn authenticator devices (for admins)',
      tags: ['authenticators'],
      security: [{ authentik: [] }],
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(WebAuthnDeviceSchema)) },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('json', toStandardSchemaV1(WebAuthnDeviceRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/authenticators/admin/webauthn/:id/',
    describeRoute({
      operationId: 'authenticators_admin_webauthn_retrieve',
      description: 'Viewset for WebAuthn authenticator devices (for admins)',
      tags: ['authenticators'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(WebAuthnDeviceSchema)) },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/authenticators/admin/webauthn/:id/',
    describeRoute({
      operationId: 'authenticators_admin_webauthn_update',
      description: 'Viewset for WebAuthn authenticator devices (for admins)',
      tags: ['authenticators'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(WebAuthnDeviceSchema)) },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(WebAuthnDeviceRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/authenticators/admin/webauthn/:id/',
    describeRoute({
      operationId: 'authenticators_admin_webauthn_destroy',
      description: 'Viewset for WebAuthn authenticator devices (for admins)',
      tags: ['authenticators'],
      security: [{ authentik: [] }],
      responses: {
        '204': { description: 'No response body' },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/authenticators/admin/webauthn/:id/',
    describeRoute({
      operationId: 'authenticators_admin_webauthn_partial_update',
      description: 'Viewset for WebAuthn authenticator devices (for admins)',
      tags: ['authenticators'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(WebAuthnDeviceSchema)) },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(PatchedWebAuthnDeviceRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/authenticators/all/',
    describeRoute({
      operationId: 'authenticators_all_list',
      description: 'Get all devices for current user',
      tags: ['authenticators'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(DeviceSchema))) },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/authenticators/duo/',
    describeRoute({
      operationId: 'authenticators_duo_list',
      description: 'Viewset for Duo authenticator devices',
      tags: ['authenticators'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PaginatedDuoDeviceListSchema)),
            },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          name: Type.Optional(Type.String()),
          ordering: Type.Optional(Type.String()),
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          page_size: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          search: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/authenticators/duo/:id/',
    describeRoute({
      operationId: 'authenticators_duo_retrieve',
      description: 'Viewset for Duo authenticator devices',
      tags: ['authenticators'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DuoDeviceSchema)) },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/authenticators/duo/:id/',
    describeRoute({
      operationId: 'authenticators_duo_update',
      description: 'Viewset for Duo authenticator devices',
      tags: ['authenticators'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DuoDeviceSchema)) },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(DuoDeviceRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/authenticators/duo/:id/',
    describeRoute({
      operationId: 'authenticators_duo_destroy',
      description: 'Viewset for Duo authenticator devices',
      tags: ['authenticators'],
      security: [{ authentik: [] }],
      responses: {
        '204': { description: 'No response body' },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/authenticators/duo/:id/',
    describeRoute({
      operationId: 'authenticators_duo_partial_update',
      description: 'Viewset for Duo authenticator devices',
      tags: ['authenticators'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(DuoDeviceSchema)) },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(PatchedDuoDeviceRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/authenticators/duo/:id/used_by/',
    describeRoute({
      operationId: 'authenticators_duo_used_by_list',
      description: 'Get a list of all objects that use this object',
      tags: ['authenticators'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(UsedBySchema))) },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/authenticators/email/',
    describeRoute({
      operationId: 'authenticators_email_list',
      description: 'Viewset for email authenticator devices',
      tags: ['authenticators'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PaginatedEmailDeviceListSchema)),
            },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          name: Type.Optional(Type.String()),
          ordering: Type.Optional(Type.String()),
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          page_size: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          search: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/authenticators/email/:id/',
    describeRoute({
      operationId: 'authenticators_email_retrieve',
      description: 'Viewset for email authenticator devices',
      tags: ['authenticators'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(EmailDeviceSchema)) },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/authenticators/email/:id/',
    describeRoute({
      operationId: 'authenticators_email_update',
      description: 'Viewset for email authenticator devices',
      tags: ['authenticators'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(EmailDeviceSchema)) },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(EmailDeviceRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/authenticators/email/:id/',
    describeRoute({
      operationId: 'authenticators_email_destroy',
      description: 'Viewset for email authenticator devices',
      tags: ['authenticators'],
      security: [{ authentik: [] }],
      responses: {
        '204': { description: 'No response body' },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/authenticators/email/:id/',
    describeRoute({
      operationId: 'authenticators_email_partial_update',
      description: 'Viewset for email authenticator devices',
      tags: ['authenticators'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(EmailDeviceSchema)) },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(PatchedEmailDeviceRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/authenticators/email/:id/used_by/',
    describeRoute({
      operationId: 'authenticators_email_used_by_list',
      description: 'Get a list of all objects that use this object',
      tags: ['authenticators'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(UsedBySchema))) },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/authenticators/endpoint/',
    describeRoute({
      operationId: 'authenticators_endpoint_list',
      description: 'Viewset for Endpoint authenticator devices',
      tags: ['authenticators'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PaginatedGoogleEndpointDeviceListSchema)),
            },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          name: Type.Optional(Type.String()),
          ordering: Type.Optional(Type.String()),
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          page_size: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          search: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/authenticators/endpoint/:uuid/',
    describeRoute({
      operationId: 'authenticators_endpoint_retrieve',
      description: 'Viewset for Endpoint authenticator devices',
      tags: ['authenticators'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GoogleEndpointDeviceSchema)),
            },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ uuid: Type.String({ format: 'uuid' }) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/authenticators/endpoint/:uuid/used_by/',
    describeRoute({
      operationId: 'authenticators_endpoint_used_by_list',
      description: 'Get a list of all objects that use this object',
      tags: ['authenticators'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(UsedBySchema))) },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ uuid: Type.String({ format: 'uuid' }) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/authenticators/password/:id/lock/',
    describeRoute({
      operationId: 'authenticators_password_lock_create',
      description: 'Prevent a password authenticator from authenticating.',
      tags: ['authenticators'],
      security: [{ authentik: [] }],
      responses: {
        '204': { description: 'Successfully locked authenticator' },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/authenticators/password/:id/unlock/',
    describeRoute({
      operationId: 'authenticators_password_unlock_create',
      description: 'Allow a locked password authenticator to authenticate again.',
      tags: ['authenticators'],
      security: [{ authentik: [] }],
      responses: {
        '204': { description: 'Successfully unlocked authenticator' },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/authenticators/sms/',
    describeRoute({
      operationId: 'authenticators_sms_list',
      description: 'Viewset for sms authenticator devices',
      tags: ['authenticators'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PaginatedSMSDeviceListSchema)),
            },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          name: Type.Optional(Type.String()),
          ordering: Type.Optional(Type.String()),
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          page_size: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          search: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/authenticators/sms/:id/',
    describeRoute({
      operationId: 'authenticators_sms_retrieve',
      description: 'Viewset for sms authenticator devices',
      tags: ['authenticators'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(SMSDeviceSchema)) },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/authenticators/sms/:id/',
    describeRoute({
      operationId: 'authenticators_sms_update',
      description: 'Viewset for sms authenticator devices',
      tags: ['authenticators'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(SMSDeviceSchema)) },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(SMSDeviceRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/authenticators/sms/:id/',
    describeRoute({
      operationId: 'authenticators_sms_destroy',
      description: 'Viewset for sms authenticator devices',
      tags: ['authenticators'],
      security: [{ authentik: [] }],
      responses: {
        '204': { description: 'No response body' },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/authenticators/sms/:id/',
    describeRoute({
      operationId: 'authenticators_sms_partial_update',
      description: 'Viewset for sms authenticator devices',
      tags: ['authenticators'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(SMSDeviceSchema)) },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(PatchedSMSDeviceRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/authenticators/sms/:id/used_by/',
    describeRoute({
      operationId: 'authenticators_sms_used_by_list',
      description: 'Get a list of all objects that use this object',
      tags: ['authenticators'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(UsedBySchema))) },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/authenticators/static/',
    describeRoute({
      operationId: 'authenticators_static_list',
      description: 'Viewset for static authenticator devices',
      tags: ['authenticators'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PaginatedStaticDeviceListSchema)),
            },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          name: Type.Optional(Type.String()),
          ordering: Type.Optional(Type.String()),
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          page_size: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          search: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/authenticators/static/:id/',
    describeRoute({
      operationId: 'authenticators_static_retrieve',
      description: 'Viewset for static authenticator devices',
      tags: ['authenticators'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(StaticDeviceSchema)) },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/authenticators/static/:id/',
    describeRoute({
      operationId: 'authenticators_static_update',
      description: 'Viewset for static authenticator devices',
      tags: ['authenticators'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(StaticDeviceSchema)) },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(StaticDeviceRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/authenticators/static/:id/',
    describeRoute({
      operationId: 'authenticators_static_destroy',
      description: 'Viewset for static authenticator devices',
      tags: ['authenticators'],
      security: [{ authentik: [] }],
      responses: {
        '204': { description: 'No response body' },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/authenticators/static/:id/',
    describeRoute({
      operationId: 'authenticators_static_partial_update',
      description: 'Viewset for static authenticator devices',
      tags: ['authenticators'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(StaticDeviceSchema)) },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(PatchedStaticDeviceRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/authenticators/static/:id/used_by/',
    describeRoute({
      operationId: 'authenticators_static_used_by_list',
      description: 'Get a list of all objects that use this object',
      tags: ['authenticators'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(UsedBySchema))) },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/authenticators/totp/',
    describeRoute({
      operationId: 'authenticators_totp_list',
      description: 'Viewset for totp authenticator devices',
      tags: ['authenticators'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PaginatedTOTPDeviceListSchema)),
            },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          name: Type.Optional(Type.String()),
          ordering: Type.Optional(Type.String()),
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          page_size: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          search: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/authenticators/totp/:id/',
    describeRoute({
      operationId: 'authenticators_totp_retrieve',
      description: 'Viewset for totp authenticator devices',
      tags: ['authenticators'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(TOTPDeviceSchema)) },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/authenticators/totp/:id/',
    describeRoute({
      operationId: 'authenticators_totp_update',
      description: 'Viewset for totp authenticator devices',
      tags: ['authenticators'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(TOTPDeviceSchema)) },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(TOTPDeviceRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/authenticators/totp/:id/',
    describeRoute({
      operationId: 'authenticators_totp_destroy',
      description: 'Viewset for totp authenticator devices',
      tags: ['authenticators'],
      security: [{ authentik: [] }],
      responses: {
        '204': { description: 'No response body' },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/authenticators/totp/:id/',
    describeRoute({
      operationId: 'authenticators_totp_partial_update',
      description: 'Viewset for totp authenticator devices',
      tags: ['authenticators'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(TOTPDeviceSchema)) },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(PatchedTOTPDeviceRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/authenticators/totp/:id/used_by/',
    describeRoute({
      operationId: 'authenticators_totp_used_by_list',
      description: 'Get a list of all objects that use this object',
      tags: ['authenticators'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(UsedBySchema))) },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/authenticators/webauthn/',
    describeRoute({
      operationId: 'authenticators_webauthn_list',
      description: 'Viewset for WebAuthn authenticator devices',
      tags: ['authenticators'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PaginatedWebAuthnDeviceListSchema)),
            },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          name: Type.Optional(Type.String()),
          ordering: Type.Optional(Type.String()),
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          page_size: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          search: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/authenticators/webauthn/:id/',
    describeRoute({
      operationId: 'authenticators_webauthn_retrieve',
      description: 'Viewset for WebAuthn authenticator devices',
      tags: ['authenticators'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(WebAuthnDeviceSchema)) },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/authenticators/webauthn/:id/',
    describeRoute({
      operationId: 'authenticators_webauthn_update',
      description: 'Viewset for WebAuthn authenticator devices',
      tags: ['authenticators'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(WebAuthnDeviceSchema)) },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(WebAuthnDeviceRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/authenticators/webauthn/:id/',
    describeRoute({
      operationId: 'authenticators_webauthn_destroy',
      description: 'Viewset for WebAuthn authenticator devices',
      tags: ['authenticators'],
      security: [{ authentik: [] }],
      responses: {
        '204': { description: 'No response body' },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/authenticators/webauthn/:id/',
    describeRoute({
      operationId: 'authenticators_webauthn_partial_update',
      description: 'Viewset for WebAuthn authenticator devices',
      tags: ['authenticators'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(WebAuthnDeviceSchema)) },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(PatchedWebAuthnDeviceRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/authenticators/webauthn/:id/used_by/',
    describeRoute({
      operationId: 'authenticators_webauthn_used_by_list',
      description: 'Get a list of all objects that use this object',
      tags: ['authenticators'],
      security: [{ authentik: [] }],
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(UsedBySchema))) },
          },
          description: '',
        },
        '400': ValidationErrorResponseResponse,
        '403': GenericErrorResponseResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
