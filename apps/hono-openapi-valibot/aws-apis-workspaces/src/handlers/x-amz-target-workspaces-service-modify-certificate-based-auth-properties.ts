import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  AccessDeniedExceptionSchema,
  ResourceNotFoundExceptionSchema,
  InvalidParameterValuesExceptionSchema,
  OperationNotSupportedExceptionSchema,
  ModifyCertificateBasedAuthPropertiesResultSchema,
  ModifyCertificateBasedAuthPropertiesRequestSchema,
} from '../components'

export const xAmzTargetWorkspacesServiceModifyCertificateBasedAuthPropertiesHandler =
  new Hono().post(
    '/#X-Amz-Target=WorkspacesService.ModifyCertificateBasedAuthProperties',
    describeRoute({
      operationId: 'ModifyCertificateBasedAuthProperties',
      description:
        'Modifies the properties of the certificate-based authentication you want to use with your WorkSpaces.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(ModifyCertificateBasedAuthPropertiesResultSchema),
            },
          },
        },
        '480': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '481': {
          description: 'InvalidParameterValuesException',
          content: {
            'application/json': { schema: resolver(InvalidParameterValuesExceptionSchema) },
          },
        },
        '482': {
          description: 'OperationNotSupportedException',
          content: {
            'application/json': { schema: resolver(OperationNotSupportedExceptionSchema) },
          },
        },
        '483': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
      },
    }),
    validator(
      'header',
      v.object({
        'x-amz-content-sha256': v.optional(v.string()),
        'x-amz-date': v.optional(v.string()),
        'x-amz-algorithm': v.optional(v.string()),
        'x-amz-credential': v.optional(v.string()),
        'x-amz-security-token': v.optional(v.string()),
        'x-amz-signature': v.optional(v.string()),
        'x-amz-signedheaders': v.optional(v.string()),
        'x-amz-target': v.literal('WorkspacesService.ModifyCertificateBasedAuthProperties'),
      }),
    ),
    validator('json', ModifyCertificateBasedAuthPropertiesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
