import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    }),
  ),
  validator(
    'json',
    type({
      actionID: type('string')
        .and(/[0-9a-zA-Z]$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe('Template post migration custom action ID.'),
      actionName: type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('Template post migration custom action name.'),
      'active?': type('boolean').describe('Template post migration custom action active status.'),
      'category?': type(
        "'DISASTER_RECOVERY' | 'OPERATING_SYSTEM' | 'LICENSE_AND_SUBSCRIPTION' | 'VALIDATION' | 'OBSERVABILITY' | 'SECURITY' | 'NETWORKING' | 'CONFIGURATION' | 'BACKUP' | 'OTHER'",
      ).describe('Template post migration custom action category.'),
      'description?': type('string')
        .and(/^[0-9a-zA-Z ():\/.,'-_#*; ]*$/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('Template post migration custom action description.'),
      documentIdentifier: type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('Template post migration custom action document identifier.'),
      'documentVersion?': type('string')
        .and(/^(\$DEFAULT|\$LATEST|[0-9]+)$/)
        .describe('Template post migration custom action document version.'),
      'externalParameters?': type({ '[string]': SsmExternalParameterSchema }).describe(
        'Template post migration custom action external parameters.',
      ),
      launchConfigurationTemplateID: type('string')
        .and(/^lct-[0-9a-zA-Z]{17}$/)
        .narrow((data, ctx) => [...data].length === 21 || ctx.mustBe('exactly 21 characters'))
        .describe('Launch configuration template ID.'),
      'mustSucceedForCutover?': type('boolean').describe(
        'Template post migration custom action must succeed for cutover.',
      ),
      'operatingSystem?': type('string')
        .and(/^(linux|windows)$/)
        .describe('Operating system eligible for this template post migration custom action.'),
      order: type('number.integer >= 1001 & number.integer <= 10000').describe(
        'Template post migration custom action order.',
      ),
      'parameters?': type({ '[string]': SsmParameterStoreParametersSchema }).describe(
        'Template post migration custom action parameters.',
      ),
      'timeoutSeconds?': type('number.integer >= 1').describe(
        'Template post migration custom action timeout in seconds.',
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
