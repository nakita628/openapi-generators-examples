import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
        'x-amz-target': z.literal('WorkspacesService.ModifyCertificateBasedAuthProperties'),
      }),
    ),
    validator('json', ModifyCertificateBasedAuthPropertiesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
