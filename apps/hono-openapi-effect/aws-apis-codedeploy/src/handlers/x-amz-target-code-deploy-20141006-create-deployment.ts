import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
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
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(CreateDeploymentOutputSchema)),
          },
        },
      },
      '480': {
        description: 'ApplicationNameRequiredException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ApplicationNameRequiredExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'InvalidApplicationNameException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidApplicationNameExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'ApplicationDoesNotExistException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ApplicationDoesNotExistExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'DeploymentGroupNameRequiredException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(DeploymentGroupNameRequiredExceptionSchema)),
          },
        },
      },
      '484': {
        description: 'InvalidDeploymentGroupNameException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidDeploymentGroupNameExceptionSchema)),
          },
        },
      },
      '485': {
        description: 'DeploymentGroupDoesNotExistException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(DeploymentGroupDoesNotExistExceptionSchema)),
          },
        },
      },
      '486': {
        description: 'RevisionRequiredException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(RevisionRequiredExceptionSchema)),
          },
        },
      },
      '487': {
        description: 'RevisionDoesNotExistException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(RevisionDoesNotExistExceptionSchema)),
          },
        },
      },
      '488': {
        description: 'InvalidRevisionException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidRevisionExceptionSchema)),
          },
        },
      },
      '489': {
        description: 'InvalidDeploymentConfigNameException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidDeploymentConfigNameExceptionSchema)),
          },
        },
      },
      '490': {
        description: 'DeploymentConfigDoesNotExistException',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(DeploymentConfigDoesNotExistExceptionSchema),
            ),
          },
        },
      },
      '491': {
        description: 'DescriptionTooLongException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(DescriptionTooLongExceptionSchema)),
          },
        },
      },
      '492': {
        description: 'DeploymentLimitExceededException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(DeploymentLimitExceededExceptionSchema)),
          },
        },
      },
      '493': {
        description: 'InvalidTargetInstancesException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidTargetInstancesExceptionSchema)),
          },
        },
      },
      '494': {
        description: 'InvalidAlarmConfigException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidAlarmConfigExceptionSchema)),
          },
        },
      },
      '495': {
        description: 'AlarmsLimitExceededException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(AlarmsLimitExceededExceptionSchema)),
          },
        },
      },
      '496': {
        description: 'InvalidAutoRollbackConfigException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidAutoRollbackConfigExceptionSchema)),
          },
        },
      },
      '497': {
        description: 'InvalidLoadBalancerInfoException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidLoadBalancerInfoExceptionSchema)),
          },
        },
      },
      '498': {
        description: 'InvalidFileExistsBehaviorException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidFileExistsBehaviorExceptionSchema)),
          },
        },
      },
      '499': {
        description: 'InvalidRoleException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidRoleExceptionSchema)),
          },
        },
      },
      '500': {
        description: 'InvalidAutoScalingGroupException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidAutoScalingGroupExceptionSchema)),
          },
        },
      },
      '501': {
        description: 'ThrottlingException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ThrottlingExceptionSchema)),
          },
        },
      },
      '502': {
        description: 'InvalidUpdateOutdatedInstancesOnlyValueException',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(InvalidUpdateOutdatedInstancesOnlyValueExceptionSchema),
            ),
          },
        },
      },
      '503': {
        description: 'InvalidIgnoreApplicationStopFailuresValueException',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(InvalidIgnoreApplicationStopFailuresValueExceptionSchema),
            ),
          },
        },
      },
      '504': {
        description: 'InvalidGitHubAccountTokenException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidGitHubAccountTokenExceptionSchema)),
          },
        },
      },
      '505': {
        description: 'InvalidTrafficRoutingConfigurationException',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(InvalidTrafficRoutingConfigurationExceptionSchema),
            ),
          },
        },
      },
    },
  }),
  validator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        'x-amz-content-sha256': Schema.optionalKey(Schema.String),
        'x-amz-date': Schema.optionalKey(Schema.String),
        'x-amz-algorithm': Schema.optionalKey(Schema.String),
        'x-amz-credential': Schema.optionalKey(Schema.String),
        'x-amz-security-token': Schema.optionalKey(Schema.String),
        'x-amz-signature': Schema.optionalKey(Schema.String),
        'x-amz-signedheaders': Schema.optionalKey(Schema.String),
        'x-amz-target': Schema.Literal('CodeDeploy_20141006.CreateDeployment'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(CreateDeploymentInputSchema)),
  (c) => { throw new Error('Not implemented') },
)
