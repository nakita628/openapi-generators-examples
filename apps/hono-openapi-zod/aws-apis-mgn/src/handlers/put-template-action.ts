import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  UninitializedAccountExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ConflictExceptionSchema,
  ValidationExceptionSchema,
  SsmExternalParameterSchema,
  SsmParameterStoreParametersSchema,
  TemplateActionDocumentSchema,
} from '../components'

export const putTemplateActionHandler = new Hono().post(
  '/PutTemplateAction',
  describeRoute({
    operationId: 'PutTemplateAction',
    description: 'Put template post migration custom action.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(TemplateActionDocumentSchema) } },
      },
      '480': {
        description: 'UninitializedAccountException',
        content: { 'application/json': { schema: resolver(UninitializedAccountExceptionSchema) } },
      },
      '481': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
      '482': {
        description: 'ValidationException',
        content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
      },
      '483': {
        description: 'ConflictException',
        content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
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
    }),
  ),
  validator(
    'json',
    z.object({
      actionID: z
        .string()
        .regex(/[0-9a-zA-Z]$/)
        .min(1)
        .max(64)
        .meta({ description: 'Template post migration custom action ID.' }),
      actionName: z
        .string()
        .min(0)
        .max(256)
        .meta({ description: 'Template post migration custom action name.' }),
      active: z
        .boolean()
        .meta({ description: 'Template post migration custom action active status.' })
        .exactOptional(),
      category: z
        .enum([
          'DISASTER_RECOVERY',
          'OPERATING_SYSTEM',
          'LICENSE_AND_SUBSCRIPTION',
          'VALIDATION',
          'OBSERVABILITY',
          'SECURITY',
          'NETWORKING',
          'CONFIGURATION',
          'BACKUP',
          'OTHER',
        ])
        .meta({ description: 'Template post migration custom action category.' })
        .exactOptional(),
      description: z
        .string()
        .regex(/^[0-9a-zA-Z ():\/.,'-_#*; ]*$/)
        .min(0)
        .max(256)
        .meta({ description: 'Template post migration custom action description.' })
        .exactOptional(),
      documentIdentifier: z
        .string()
        .min(0)
        .max(256)
        .meta({ description: 'Template post migration custom action document identifier.' }),
      documentVersion: z
        .string()
        .regex(/^(\$DEFAULT|\$LATEST|[0-9]+)$/)
        .meta({ description: 'Template post migration custom action document version.' })
        .exactOptional(),
      externalParameters: z
        .record(z.string(), SsmExternalParameterSchema)
        .meta({ description: 'Template post migration custom action external parameters.' })
        .exactOptional(),
      launchConfigurationTemplateID: z
        .string()
        .regex(/^lct-[0-9a-zA-Z]{17}$/)
        .length(21)
        .meta({ description: 'Launch configuration template ID.' }),
      mustSucceedForCutover: z
        .boolean()
        .meta({ description: 'Template post migration custom action must succeed for cutover.' })
        .exactOptional(),
      operatingSystem: z
        .string()
        .regex(/^(linux|windows)$/)
        .meta({
          description: 'Operating system eligible for this template post migration custom action.',
        })
        .exactOptional(),
      order: z
        .int()
        .min(1001)
        .max(10000)
        .meta({ description: 'Template post migration custom action order.' }),
      parameters: z
        .record(z.string(), SsmParameterStoreParametersSchema)
        .meta({ description: 'Template post migration custom action parameters.' })
        .exactOptional(),
      timeoutSeconds: z
        .int()
        .min(1)
        .meta({ description: 'Template post migration custom action timeout in seconds.' })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
