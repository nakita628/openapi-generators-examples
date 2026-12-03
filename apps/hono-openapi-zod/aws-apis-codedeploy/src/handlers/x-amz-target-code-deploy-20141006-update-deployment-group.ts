import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InvalidTagExceptionSchema,
  ApplicationDoesNotExistExceptionSchema,
  ApplicationNameRequiredExceptionSchema,
  InvalidApplicationNameExceptionSchema,
  DeploymentGroupNameRequiredExceptionSchema,
  InvalidDeploymentGroupNameExceptionSchema,
  DeploymentConfigDoesNotExistExceptionSchema,
  DeploymentGroupDoesNotExistExceptionSchema,
  InvalidDeploymentConfigNameExceptionSchema,
  InvalidAlarmConfigExceptionSchema,
  AlarmsLimitExceededExceptionSchema,
  InvalidAutoRollbackConfigExceptionSchema,
  InvalidLoadBalancerInfoExceptionSchema,
  InvalidRoleExceptionSchema,
  InvalidAutoScalingGroupExceptionSchema,
  ThrottlingExceptionSchema,
  InvalidTrafficRoutingConfigurationExceptionSchema,
  DeploymentGroupAlreadyExistsExceptionSchema,
  InvalidEC2TagExceptionSchema,
  LifecycleHookLimitExceededExceptionSchema,
  InvalidTriggerConfigExceptionSchema,
  TriggerTargetsLimitExceededExceptionSchema,
  InvalidDeploymentStyleExceptionSchema,
  InvalidBlueGreenDeploymentConfigurationExceptionSchema,
  InvalidEC2TagCombinationExceptionSchema,
  InvalidOnPremisesTagCombinationExceptionSchema,
  TagSetListLimitExceededExceptionSchema,
  InvalidInputExceptionSchema,
  InvalidECSServiceExceptionSchema,
  InvalidTargetGroupPairExceptionSchema,
  ECSServiceMappingLimitExceededExceptionSchema,
  UpdateDeploymentGroupOutputSchema,
  UpdateDeploymentGroupInputSchema,
} from '../components'

export const xAmzTargetCodeDeploy20141006UpdateDeploymentGroupHandler = new Hono().post(
  '/#X-Amz-Target=CodeDeploy_20141006.UpdateDeploymentGroup',
  describeRoute({
    operationId: 'UpdateDeploymentGroup',
    description: 'Changes information about a deployment group.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(UpdateDeploymentGroupOutputSchema) } },
      },
      '480': {
        description: 'ApplicationNameRequiredException',
        content: {
          'application/json': { schema: resolver(ApplicationNameRequiredExceptionSchema) },
        },
      },
      '481': {
        description: 'InvalidApplicationNameException',
        content: {
          'application/json': { schema: resolver(InvalidApplicationNameExceptionSchema) },
        },
      },
      '482': {
        description: 'ApplicationDoesNotExistException',
        content: {
          'application/json': { schema: resolver(ApplicationDoesNotExistExceptionSchema) },
        },
      },
      '483': {
        description: 'InvalidDeploymentGroupNameException',
        content: {
          'application/json': { schema: resolver(InvalidDeploymentGroupNameExceptionSchema) },
        },
      },
      '484': {
        description: 'DeploymentGroupAlreadyExistsException',
        content: {
          'application/json': { schema: resolver(DeploymentGroupAlreadyExistsExceptionSchema) },
        },
      },
      '485': {
        description: 'DeploymentGroupNameRequiredException',
        content: {
          'application/json': { schema: resolver(DeploymentGroupNameRequiredExceptionSchema) },
        },
      },
      '486': {
        description: 'DeploymentGroupDoesNotExistException',
        content: {
          'application/json': { schema: resolver(DeploymentGroupDoesNotExistExceptionSchema) },
        },
      },
      '487': {
        description: 'InvalidEC2TagException',
        content: { 'application/json': { schema: resolver(InvalidEC2TagExceptionSchema) } },
      },
      '488': {
        description: 'InvalidTagException',
        content: { 'application/json': { schema: resolver(InvalidTagExceptionSchema) } },
      },
      '489': {
        description: 'InvalidAutoScalingGroupException',
        content: {
          'application/json': { schema: resolver(InvalidAutoScalingGroupExceptionSchema) },
        },
      },
      '490': {
        description: 'InvalidDeploymentConfigNameException',
        content: {
          'application/json': { schema: resolver(InvalidDeploymentConfigNameExceptionSchema) },
        },
      },
      '491': {
        description: 'DeploymentConfigDoesNotExistException',
        content: {
          'application/json': { schema: resolver(DeploymentConfigDoesNotExistExceptionSchema) },
        },
      },
      '492': {
        description: 'InvalidRoleException',
        content: { 'application/json': { schema: resolver(InvalidRoleExceptionSchema) } },
      },
      '493': {
        description: 'LifecycleHookLimitExceededException',
        content: {
          'application/json': { schema: resolver(LifecycleHookLimitExceededExceptionSchema) },
        },
      },
      '494': {
        description: 'InvalidTriggerConfigException',
        content: { 'application/json': { schema: resolver(InvalidTriggerConfigExceptionSchema) } },
      },
      '495': {
        description: 'TriggerTargetsLimitExceededException',
        content: {
          'application/json': { schema: resolver(TriggerTargetsLimitExceededExceptionSchema) },
        },
      },
      '496': {
        description: 'InvalidAlarmConfigException',
        content: { 'application/json': { schema: resolver(InvalidAlarmConfigExceptionSchema) } },
      },
      '497': {
        description: 'AlarmsLimitExceededException',
        content: { 'application/json': { schema: resolver(AlarmsLimitExceededExceptionSchema) } },
      },
      '498': {
        description: 'InvalidAutoRollbackConfigException',
        content: {
          'application/json': { schema: resolver(InvalidAutoRollbackConfigExceptionSchema) },
        },
      },
      '499': {
        description: 'InvalidLoadBalancerInfoException',
        content: {
          'application/json': { schema: resolver(InvalidLoadBalancerInfoExceptionSchema) },
        },
      },
      '500': {
        description: 'InvalidDeploymentStyleException',
        content: {
          'application/json': { schema: resolver(InvalidDeploymentStyleExceptionSchema) },
        },
      },
      '501': {
        description: 'InvalidBlueGreenDeploymentConfigurationException',
        content: {
          'application/json': {
            schema: resolver(InvalidBlueGreenDeploymentConfigurationExceptionSchema),
          },
        },
      },
      '502': {
        description: 'InvalidEC2TagCombinationException',
        content: {
          'application/json': { schema: resolver(InvalidEC2TagCombinationExceptionSchema) },
        },
      },
      '503': {
        description: 'InvalidOnPremisesTagCombinationException',
        content: {
          'application/json': { schema: resolver(InvalidOnPremisesTagCombinationExceptionSchema) },
        },
      },
      '504': {
        description: 'TagSetListLimitExceededException',
        content: {
          'application/json': { schema: resolver(TagSetListLimitExceededExceptionSchema) },
        },
      },
      '505': {
        description: 'InvalidInputException',
        content: { 'application/json': { schema: resolver(InvalidInputExceptionSchema) } },
      },
      '506': {
        description: 'ThrottlingException',
        content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
      },
      '507': {
        description: 'InvalidECSServiceException',
        content: { 'application/json': { schema: resolver(InvalidECSServiceExceptionSchema) } },
      },
      '508': {
        description: 'InvalidTargetGroupPairException',
        content: {
          'application/json': { schema: resolver(InvalidTargetGroupPairExceptionSchema) },
        },
      },
      '509': {
        description: 'ECSServiceMappingLimitExceededException',
        content: {
          'application/json': { schema: resolver(ECSServiceMappingLimitExceededExceptionSchema) },
        },
      },
      '510': {
        description: 'InvalidTrafficRoutingConfigurationException',
        content: {
          'application/json': {
            schema: resolver(InvalidTrafficRoutingConfigurationExceptionSchema),
          },
        },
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
      'x-amz-target': z.literal('CodeDeploy_20141006.UpdateDeploymentGroup'),
    }),
  ),
  validator('json', UpdateDeploymentGroupInputSchema),
  (c) => { throw new Error('Not implemented') },
)
