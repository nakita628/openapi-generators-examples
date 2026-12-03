import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  PublicCreateApprovalRequestSchema,
  PublicObjectApprovalStatusSchema,
  PublicPipelineRulesSchema,
  PublicPipelineRulesPatchRequestSchema,
  PublicPipelineRulesUpdateRequestSchema,
  PublicPipelineStagePermissionsSchema,
  PublicPipelineStagePermissionsUpdateRequestSchema,
  ErrorResponse,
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

export const crmHandler = new Hono()
  .get(
    '/crm/pipelines-rules/2026-09/:objectTypeId/:pipelineId',
    describeRoute({
      tags: ['Basic'],
      summary: 'Retrieve rules',
      description:
        'Retrieve the rules associated with a specific pipeline in your HubSpot account. This endpoint allows you to access governance validation rules and approval stages for the specified pipeline. It is useful for understanding the constraints and approval processes applied to the pipeline.',
      operationId: 'get-/crm/pipelines-rules/2026-09/{objectTypeId}/{pipelineId}',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PublicPipelineRulesSchema)),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [{ oauth2: ['crm.pipelines.governance.read'] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          objectTypeId: Type.String({ examples: [null] }),
          pipelineId: Type.String({ examples: [null] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/crm/pipelines-rules/2026-09/:objectTypeId/:pipelineId',
    describeRoute({
      tags: ['Basic'],
      summary: 'Update rules (Replace)',
      description:
        'Update the rules for a specific pipeline in your HubSpot account. This endpoint allows you to modify governance validation rules and approval stages associated with a pipeline. It requires specifying the object type and pipeline identifiers.',
      operationId: 'put-/crm/pipelines-rules/2026-09/{objectTypeId}/{pipelineId}',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PublicPipelineRulesSchema)),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [{ oauth2: ['crm.pipelines.governance.write'] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          objectTypeId: Type.String({ examples: [null] }),
          pipelineId: Type.String({ examples: [null] }),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(PublicPipelineRulesUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/crm/pipelines-rules/2026-09/:objectTypeId/:pipelineId',
    describeRoute({
      tags: ['Basic'],
      summary: 'Delete',
      description:
        'Delete a specific set of pipeline rules associated with a given object type and pipeline ID in your HubSpot account. This operation is useful for removing obsolete or incorrect rules from a pipeline. Ensure that the objectTypeId and pipelineId are correctly specified to avoid unintended deletions.',
      operationId: 'delete-/crm/pipelines-rules/2026-09/{objectTypeId}/{pipelineId}',
      responses: { '204': { description: 'No content', content: {} }, default: ErrorResponse },
      security: [{ oauth2: ['crm.pipelines.governance.write'] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          objectTypeId: Type.String({ examples: [null] }),
          pipelineId: Type.String({ examples: [null] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/crm/pipelines-rules/2026-09/:objectTypeId/:pipelineId',
    describeRoute({
      tags: ['Basic'],
      summary: 'Update rules (Partial)',
      description:
        'Update the rules for a specific pipeline within a given object type in HubSpot. This operation allows you to modify governance validation rules and approval stages for the specified pipeline. It is useful for maintaining or altering the workflow rules associated with your pipelines.',
      operationId: 'patch-/crm/pipelines-rules/2026-09/{objectTypeId}/{pipelineId}',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PublicPipelineRulesSchema)),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [{ oauth2: ['crm.pipelines.governance.write'] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          objectTypeId: Type.String({ examples: [null] }),
          pipelineId: Type.String({ examples: [null] }),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(PublicPipelineRulesPatchRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/crm/pipelines-rules/2026-09/:objectTypeId/:pipelineId/approvals/start',
    describeRoute({
      tags: ['Advanced'],
      summary: 'Start Approval',
      description:
        'Initiate the approval process for a specific pipeline within a given object type. This endpoint is useful for triggering approval workflows that are associated with pipeline stages, ensuring that the necessary approvals are obtained before proceeding with further actions in the pipeline.',
      operationId:
        'post-/crm/pipelines-rules/2026-09/{objectTypeId}/{pipelineId}/approvals/start_/crm/pipelines-rules/2026-09-beta/{objectTypeId}/{pipelineId}/approvals/start',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PublicObjectApprovalStatusSchema)),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [{ oauth2: ['crm.pipelines.governance.write'] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          objectTypeId: Type.String({ examples: [null] }),
          pipelineId: Type.String({ examples: [null] }),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(PublicCreateApprovalRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/crm/pipelines-rules/2026-09/:objectTypeId/:pipelineId/approvals/:objectId',
    describeRoute({
      tags: ['Basic'],
      summary: 'Retrieve Approval',
      description:
        'Retrieve the approval status of a specific object within a pipeline. This endpoint is useful for checking the current approval state of an object, which can be critical in workflows that require validation or authorization steps.',
      operationId:
        'get-/crm/pipelines-rules/2026-09/{objectTypeId}/{pipelineId}/approvals/{objectId}',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PublicObjectApprovalStatusSchema)),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [{ oauth2: ['crm.pipelines.approval.read'] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          objectId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          objectTypeId: Type.String({ examples: [null] }),
          pipelineId: Type.String({ examples: [null] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/crm/pipelines-rules/2026-09/:objectTypeId/:pipelineId/stage-edit-permissions',
    describeRoute({
      tags: ['Basic'],
      summary: 'Retrieve permissions',
      description:
        'Retrieve the stage edit permissions for a specific pipeline in your HubSpot account. This endpoint allows you to view the permissions set for editing stages within a given pipeline, identified by its object type and pipeline ID. This can be useful for managing access and ensuring that only authorized users can modify pipeline stages.',
      operationId:
        'get-/crm/pipelines-rules/2026-09/{objectTypeId}/{pipelineId}/stage-edit-permissions',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PublicPipelineStagePermissionsSchema)),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [{ oauth2: ['crm.pipelines.stage_permissions.read'] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          objectTypeId: Type.String({ examples: [null] }),
          pipelineId: Type.String({ examples: [null] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/crm/pipelines-rules/2026-09/:objectTypeId/:pipelineId/stage-edit-permissions',
    describeRoute({
      tags: ['Basic'],
      summary: 'Update permissions',
      description:
        'Update the stage edit permissions for a specific pipeline in your HubSpot account. This endpoint allows you to modify which users or teams have access to edit stages within a specified pipeline. It is useful for managing access control and ensuring that only authorized personnel can make changes to the pipeline stages.',
      operationId:
        'put-/crm/pipelines-rules/2026-09/{objectTypeId}/{pipelineId}/stage-edit-permissions',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PublicPipelineStagePermissionsSchema)),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [{ oauth2: ['crm.pipelines.stage_permissions.write'] }],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          objectTypeId: Type.String({ examples: [null] }),
          pipelineId: Type.String({ examples: [null] }),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(PublicPipelineStagePermissionsUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
