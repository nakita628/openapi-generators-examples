import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.partial(
      v.object({
        'x-amz-content-sha256': v.string(),
        'x-amz-date': v.string(),
        'x-amz-algorithm': v.string(),
        'x-amz-credential': v.string(),
        'x-amz-security-token': v.string(),
        'x-amz-signature': v.string(),
        'x-amz-signedheaders': v.string(),
      }),
    ),
  ),
  validator(
    'json',
    v.object({
      actionID: v.pipe(
        v.pipe(v.string(), v.regex(/[0-9a-zA-Z]$/), v.minCodePoints(1), v.maxCodePoints(64)),
        v.description('Template post migration custom action ID.'),
      ),
      actionName: v.pipe(
        v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(256)),
        v.description('Template post migration custom action name.'),
      ),
      active: v.optional(
        v.pipe(v.boolean(), v.description('Template post migration custom action active status.')),
      ),
      category: v.optional(
        v.pipe(
          v.picklist([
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
          ]),
          v.description('Template post migration custom action category.'),
        ),
      ),
      description: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[0-9a-zA-Z ():\/.,'-_#*; ]*$/),
            v.minCodePoints(0),
            v.maxCodePoints(256),
          ),
          v.description('Template post migration custom action description.'),
        ),
      ),
      documentIdentifier: v.pipe(
        v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(256)),
        v.description('Template post migration custom action document identifier.'),
      ),
      documentVersion: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^(\$DEFAULT|\$LATEST|[0-9]+)$/)),
          v.description('Template post migration custom action document version.'),
        ),
      ),
      externalParameters: v.optional(
        v.pipe(
          v.record(v.string(), SsmExternalParameterSchema),
          v.description('Template post migration custom action external parameters.'),
        ),
      ),
      launchConfigurationTemplateID: v.pipe(
        v.pipe(v.string(), v.regex(/^lct-[0-9a-zA-Z]{17}$/), v.codePoints(21)),
        v.description('Launch configuration template ID.'),
      ),
      mustSucceedForCutover: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Template post migration custom action must succeed for cutover.'),
        ),
      ),
      operatingSystem: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^(linux|windows)$/)),
          v.description(
            'Operating system eligible for this template post migration custom action.',
          ),
        ),
      ),
      order: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1001), v.maxValue(10000)),
        v.description('Template post migration custom action order.'),
      ),
      parameters: v.optional(
        v.pipe(
          v.record(v.string(), SsmParameterStoreParametersSchema),
          v.description('Template post migration custom action parameters.'),
        ),
      ),
      timeoutSeconds: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1)),
          v.description('Template post migration custom action timeout in seconds.'),
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
