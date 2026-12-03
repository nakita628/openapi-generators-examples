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
  InvalidTagsToAddExceptionSchema,
  InvalidDeploymentConfigNameExceptionSchema,
  InvalidAlarmConfigExceptionSchema,
  AlarmsLimitExceededExceptionSchema,
  InvalidAutoRollbackConfigExceptionSchema,
  InvalidLoadBalancerInfoExceptionSchema,
  InvalidRoleExceptionSchema,
  InvalidAutoScalingGroupExceptionSchema,
  ThrottlingExceptionSchema,
  InvalidTrafficRoutingConfigurationExceptionSchema,
  CreateDeploymentGroupOutputSchema,
  CreateDeploymentGroupInputSchema,
  DeploymentGroupAlreadyExistsExceptionSchema,
  InvalidEC2TagExceptionSchema,
  RoleRequiredExceptionSchema,
  DeploymentGroupLimitExceededExceptionSchema,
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
} from '../components'

export const xAmzTargetCodeDeploy20141006CreateDeploymentGroupHandler = new Hono().post(
  '/#X-Amz-Target=CodeDeploy_20141006.CreateDeploymentGroup',
  describeRoute({
    operationId: 'CreateDeploymentGroup',
    description: 'Creates a deployment group to which application revisions are deployed.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(CreateDeploymentGroupOutputSchema) } },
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
        description: 'DeploymentGroupNameRequiredException',
        content: {
          'application/json': { schema: resolver(DeploymentGroupNameRequiredExceptionSchema) },
        },
      },
      '484': {
        description: 'InvalidDeploymentGroupNameException',
        content: {
          'application/json': { schema: resolver(InvalidDeploymentGroupNameExceptionSchema) },
        },
      },
      '485': {
        description: 'DeploymentGroupAlreadyExistsException',
        content: {
          'application/json': { schema: resolver(DeploymentGroupAlreadyExistsExceptionSchema) },
        },
      },
      '486': {
        description: 'InvalidEC2TagException',
        content: { 'application/json': { schema: resolver(InvalidEC2TagExceptionSchema) } },
      },
      '487': {
        description: 'InvalidTagException',
        content: { 'application/json': { schema: resolver(InvalidTagExceptionSchema) } },
      },
      '488': {
        description: 'InvalidAutoScalingGroupException',
        content: {
          'application/json': { schema: resolver(InvalidAutoScalingGroupExceptionSchema) },
        },
      },
      '489': {
        description: 'InvalidDeploymentConfigNameException',
        content: {
          'application/json': { schema: resolver(InvalidDeploymentConfigNameExceptionSchema) },
        },
      },
      '490': {
        description: 'DeploymentConfigDoesNotExistException',
        content: {
          'application/json': { schema: resolver(DeploymentConfigDoesNotExistExceptionSchema) },
        },
      },
      '491': {
        description: 'RoleRequiredException',
        content: { 'application/json': { schema: resolver(RoleRequiredExceptionSchema) } },
      },
      '492': {
        description: 'InvalidRoleException',
        content: { 'application/json': { schema: resolver(InvalidRoleExceptionSchema) } },
      },
      '493': {
        description: 'DeploymentGroupLimitExceededException',
        content: {
          'application/json': { schema: resolver(DeploymentGroupLimitExceededExceptionSchema) },
        },
      },
      '494': {
        description: 'LifecycleHookLimitExceededException',
        content: {
          'application/json': { schema: resolver(LifecycleHookLimitExceededExceptionSchema) },
        },
      },
      '495': {
        description: 'InvalidTriggerConfigException',
        content: { 'application/json': { schema: resolver(InvalidTriggerConfigExceptionSchema) } },
      },
      '496': {
        description: 'TriggerTargetsLimitExceededException',
        content: {
          'application/json': { schema: resolver(TriggerTargetsLimitExceededExceptionSchema) },
        },
      },
      '497': {
        description: 'InvalidAlarmConfigException',
        content: { 'application/json': { schema: resolver(InvalidAlarmConfigExceptionSchema) } },
      },
      '498': {
        description: 'AlarmsLimitExceededException',
        content: { 'application/json': { schema: resolver(AlarmsLimitExceededExceptionSchema) } },
      },
      '499': {
        description: 'InvalidAutoRollbackConfigException',
        content: {
          'application/json': { schema: resolver(InvalidAutoRollbackConfigExceptionSchema) },
        },
      },
      '500': {
        description: 'InvalidLoadBalancerInfoException',
        content: {
          'application/json': { schema: resolver(InvalidLoadBalancerInfoExceptionSchema) },
        },
      },
      '501': {
        description: 'InvalidDeploymentStyleException',
        content: {
          'application/json': { schema: resolver(InvalidDeploymentStyleExceptionSchema) },
        },
      },
      '502': {
        description: 'InvalidBlueGreenDeploymentConfigurationException',
        content: {
          'application/json': {
            schema: resolver(InvalidBlueGreenDeploymentConfigurationExceptionSchema),
          },
        },
      },
      '503': {
        description: 'InvalidEC2TagCombinationException',
        content: {
          'application/json': { schema: resolver(InvalidEC2TagCombinationExceptionSchema) },
        },
      },
      '504': {
        description: 'InvalidOnPremisesTagCombinationException',
        content: {
          'application/json': { schema: resolver(InvalidOnPremisesTagCombinationExceptionSchema) },
        },
      },
      '505': {
        description: 'TagSetListLimitExceededException',
        content: {
          'application/json': { schema: resolver(TagSetListLimitExceededExceptionSchema) },
        },
      },
      '506': {
        description: 'InvalidInputException',
        content: { 'application/json': { schema: resolver(InvalidInputExceptionSchema) } },
      },
      '507': {
        description: 'ThrottlingException',
        content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
      },
      '508': {
        description: 'InvalidECSServiceException',
        content: { 'application/json': { schema: resolver(InvalidECSServiceExceptionSchema) } },
      },
      '509': {
        description: 'InvalidTargetGroupPairException',
        content: {
          'application/json': { schema: resolver(InvalidTargetGroupPairExceptionSchema) },
        },
      },
      '510': {
        description: 'ECSServiceMappingLimitExceededException',
        content: {
          'application/json': { schema: resolver(ECSServiceMappingLimitExceededExceptionSchema) },
        },
      },
      '511': {
        description: 'InvalidTagsToAddException',
        content: { 'application/json': { schema: resolver(InvalidTagsToAddExceptionSchema) } },
      },
      '512': {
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
      'x-amz-target': z.literal('CodeDeploy_20141006.CreateDeploymentGroup'),
    }),
  ),
  validator('json', CreateDeploymentGroupInputSchema),
  (c) => { throw new Error('Not implemented') },
)
