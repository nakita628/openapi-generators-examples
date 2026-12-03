import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ApplicationDoesNotExistExceptionSchema,
  ApplicationNameRequiredExceptionSchema,
  InvalidApplicationNameExceptionSchema,
  RevisionRequiredExceptionSchema,
  InvalidRevisionExceptionSchema,
  DeploymentGroupNameRequiredExceptionSchema,
  InvalidDeploymentGroupNameExceptionSchema,
  DeploymentConfigDoesNotExistExceptionSchema,
  CreateDeploymentOutputSchema,
  CreateDeploymentInputSchema,
  DeploymentGroupDoesNotExistExceptionSchema,
  RevisionDoesNotExistExceptionSchema,
  InvalidDeploymentConfigNameExceptionSchema,
  DescriptionTooLongExceptionSchema,
  DeploymentLimitExceededExceptionSchema,
  InvalidTargetInstancesExceptionSchema,
  InvalidAlarmConfigExceptionSchema,
  AlarmsLimitExceededExceptionSchema,
  InvalidAutoRollbackConfigExceptionSchema,
  InvalidLoadBalancerInfoExceptionSchema,
  InvalidFileExistsBehaviorExceptionSchema,
  InvalidRoleExceptionSchema,
  InvalidAutoScalingGroupExceptionSchema,
  ThrottlingExceptionSchema,
  InvalidUpdateOutdatedInstancesOnlyValueExceptionSchema,
  InvalidIgnoreApplicationStopFailuresValueExceptionSchema,
  InvalidGitHubAccountTokenExceptionSchema,
  InvalidTrafficRoutingConfigurationExceptionSchema,
} from '../components'

export const xAmzTargetCodeDeploy20141006CreateDeploymentHandler = new Hono().post(
  '/#X-Amz-Target=CodeDeploy_20141006.CreateDeployment',
  describeRoute({
    operationId: 'CreateDeployment',
    description: 'Deploys an application revision through the specified deployment group.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(CreateDeploymentOutputSchema) } },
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
        description: 'DeploymentGroupDoesNotExistException',
        content: {
          'application/json': { schema: resolver(DeploymentGroupDoesNotExistExceptionSchema) },
        },
      },
      '486': {
        description: 'RevisionRequiredException',
        content: { 'application/json': { schema: resolver(RevisionRequiredExceptionSchema) } },
      },
      '487': {
        description: 'RevisionDoesNotExistException',
        content: { 'application/json': { schema: resolver(RevisionDoesNotExistExceptionSchema) } },
      },
      '488': {
        description: 'InvalidRevisionException',
        content: { 'application/json': { schema: resolver(InvalidRevisionExceptionSchema) } },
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
        description: 'DescriptionTooLongException',
        content: { 'application/json': { schema: resolver(DescriptionTooLongExceptionSchema) } },
      },
      '492': {
        description: 'DeploymentLimitExceededException',
        content: {
          'application/json': { schema: resolver(DeploymentLimitExceededExceptionSchema) },
        },
      },
      '493': {
        description: 'InvalidTargetInstancesException',
        content: {
          'application/json': { schema: resolver(InvalidTargetInstancesExceptionSchema) },
        },
      },
      '494': {
        description: 'InvalidAlarmConfigException',
        content: { 'application/json': { schema: resolver(InvalidAlarmConfigExceptionSchema) } },
      },
      '495': {
        description: 'AlarmsLimitExceededException',
        content: { 'application/json': { schema: resolver(AlarmsLimitExceededExceptionSchema) } },
      },
      '496': {
        description: 'InvalidAutoRollbackConfigException',
        content: {
          'application/json': { schema: resolver(InvalidAutoRollbackConfigExceptionSchema) },
        },
      },
      '497': {
        description: 'InvalidLoadBalancerInfoException',
        content: {
          'application/json': { schema: resolver(InvalidLoadBalancerInfoExceptionSchema) },
        },
      },
      '498': {
        description: 'InvalidFileExistsBehaviorException',
        content: {
          'application/json': { schema: resolver(InvalidFileExistsBehaviorExceptionSchema) },
        },
      },
      '499': {
        description: 'InvalidRoleException',
        content: { 'application/json': { schema: resolver(InvalidRoleExceptionSchema) } },
      },
      '500': {
        description: 'InvalidAutoScalingGroupException',
        content: {
          'application/json': { schema: resolver(InvalidAutoScalingGroupExceptionSchema) },
        },
      },
      '501': {
        description: 'ThrottlingException',
        content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
      },
      '502': {
        description: 'InvalidUpdateOutdatedInstancesOnlyValueException',
        content: {
          'application/json': {
            schema: resolver(InvalidUpdateOutdatedInstancesOnlyValueExceptionSchema),
          },
        },
      },
      '503': {
        description: 'InvalidIgnoreApplicationStopFailuresValueException',
        content: {
          'application/json': {
            schema: resolver(InvalidIgnoreApplicationStopFailuresValueExceptionSchema),
          },
        },
      },
      '504': {
        description: 'InvalidGitHubAccountTokenException',
        content: {
          'application/json': { schema: resolver(InvalidGitHubAccountTokenExceptionSchema) },
        },
      },
      '505': {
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
      'x-amz-target': z.literal('CodeDeploy_20141006.CreateDeployment'),
    }),
  ),
  validator('json', CreateDeploymentInputSchema),
  (c) => { throw new Error('Not implemented') },
)
