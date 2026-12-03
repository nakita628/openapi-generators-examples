import { Elysia } from 'elysia'
import {
  ChecksumSchema,
  ChecksumStringSchema,
  ChecksumTypeSchema,
  DefinitionSchema,
  DefinitionsSchema,
  DeploymentTypeSchema,
  EdgeDeploymentSchema,
  EdgeDeploymentsSchema,
  EntityNameSchema,
  FailureHandlingPolicySchema,
  GetDeploymentsResultSchema,
  InternalServiceExceptionSchema,
  ModelStateSchema,
  S3UriSchema,
} from '../../components/schemas'
import { GetdeploymentsModel } from './model'

export const getdeployments = new Elysia()
  .model({
    Checksum: ChecksumSchema,
    ChecksumString: ChecksumStringSchema,
    ChecksumType: ChecksumTypeSchema,
    Definition: DefinitionSchema,
    Definitions: DefinitionsSchema,
    DeploymentType: DeploymentTypeSchema,
    EdgeDeployment: EdgeDeploymentSchema,
    EdgeDeployments: EdgeDeploymentsSchema,
    EntityName: EntityNameSchema,
    FailureHandlingPolicy: FailureHandlingPolicySchema,
    GetDeploymentsResult: GetDeploymentsResultSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    ModelState: ModelStateSchema,
    S3Uri: S3UriSchema,
  })
  .post('/GetDeployments', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: GetdeploymentsModel.GetDeploymentsHeaders,
    body: GetdeploymentsModel.GetDeploymentsBody,
    response: { 200: 'GetDeploymentsResult', 480: 'InternalServiceException' },
    detail: {
      tags: [],
      description: 'Use to get the active deployments from a device.',
      operationId: 'GetDeployments',
    },
  })
