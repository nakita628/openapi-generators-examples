import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  UninitializedAccountExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ConflictExceptionSchema,
  ValidationExceptionSchema,
  SourceServerActionDocumentSchema,
  SsmExternalParameterSchema,
  SsmParameterStoreParametersSchema,
} from '../components'

export const putSourceServerActionHandler = new Hono().post(
  '/PutSourceServerAction',
  describeRoute({
    operationId: 'PutSourceServerAction',
    description: 'Put source server post migration custom action.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(SourceServerActionDocumentSchema) } },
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
        v.description('Source server post migration custom action ID.'),
      ),
      actionName: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^[^\s\x00]( *[^\s\x00])*$/),
          v.minCodePoints(1),
          v.maxCodePoints(256),
        ),
        v.description('Source server post migration custom action name.'),
      ),
      active: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Source server post migration custom action active status.'),
        ),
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
          v.description('Source server post migration custom action category.'),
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
          v.description('Source server post migration custom action description.'),
        ),
      ),
      documentIdentifier: v.pipe(
        v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(256)),
        v.description('Source server post migration custom action document identifier.'),
      ),
      documentVersion: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^(\$DEFAULT|\$LATEST|[0-9]+)$/)),
          v.description('Source server post migration custom action document version.'),
        ),
      ),
      externalParameters: v.optional(
        v.pipe(
          v.record(v.string(), SsmExternalParameterSchema),
          v.description('Source server post migration custom action external parameters.'),
        ),
      ),
      mustSucceedForCutover: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Source server post migration custom action must succeed for cutover.'),
        ),
      ),
      order: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1001), v.maxValue(10000)),
        v.description('Source server post migration custom action order.'),
      ),
      parameters: v.optional(
        v.pipe(
          v.record(v.string(), SsmParameterStoreParametersSchema),
          v.description('Source server post migration custom action parameters.'),
        ),
      ),
      sourceServerID: v.pipe(
        v.pipe(v.string(), v.regex(/^s-[0-9a-zA-Z]{17}$/), v.codePoints(19)),
        v.description('Source server ID.'),
      ),
      timeoutSeconds: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1)),
          v.description('Source server post migration custom action timeout in seconds.'),
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
