import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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
            schema: resolver(toStandardSchemaV1(CreateDeploymentOutputSchema)),
          },
        },
      },
      '480': {
        description: 'ApplicationNameRequiredException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ApplicationNameRequiredExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'InvalidApplicationNameException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidApplicationNameExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'ApplicationDoesNotExistException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ApplicationDoesNotExistExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'DeploymentGroupNameRequiredException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(DeploymentGroupNameRequiredExceptionSchema)),
          },
        },
      },
      '484': {
        description: 'InvalidDeploymentGroupNameException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidDeploymentGroupNameExceptionSchema)),
          },
        },
      },
      '485': {
        description: 'DeploymentGroupDoesNotExistException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(DeploymentGroupDoesNotExistExceptionSchema)),
          },
        },
      },
      '486': {
        description: 'RevisionRequiredException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(RevisionRequiredExceptionSchema)),
          },
        },
      },
      '487': {
        description: 'RevisionDoesNotExistException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(RevisionDoesNotExistExceptionSchema)),
          },
        },
      },
      '488': {
        description: 'InvalidRevisionException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidRevisionExceptionSchema)),
          },
        },
      },
      '489': {
        description: 'InvalidDeploymentConfigNameException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidDeploymentConfigNameExceptionSchema)),
          },
        },
      },
      '490': {
        description: 'DeploymentConfigDoesNotExistException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(DeploymentConfigDoesNotExistExceptionSchema)),
          },
        },
      },
      '491': {
        description: 'DescriptionTooLongException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(DescriptionTooLongExceptionSchema)),
          },
        },
      },
      '492': {
        description: 'DeploymentLimitExceededException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(DeploymentLimitExceededExceptionSchema)),
          },
        },
      },
      '493': {
        description: 'InvalidTargetInstancesException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidTargetInstancesExceptionSchema)),
          },
        },
      },
      '494': {
        description: 'InvalidAlarmConfigException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidAlarmConfigExceptionSchema)),
          },
        },
      },
      '495': {
        description: 'AlarmsLimitExceededException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(AlarmsLimitExceededExceptionSchema)),
          },
        },
      },
      '496': {
        description: 'InvalidAutoRollbackConfigException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidAutoRollbackConfigExceptionSchema)),
          },
        },
      },
      '497': {
        description: 'InvalidLoadBalancerInfoException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidLoadBalancerInfoExceptionSchema)),
          },
        },
      },
      '498': {
        description: 'InvalidFileExistsBehaviorException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidFileExistsBehaviorExceptionSchema)),
          },
        },
      },
      '499': {
        description: 'InvalidRoleException',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(InvalidRoleExceptionSchema)) },
        },
      },
      '500': {
        description: 'InvalidAutoScalingGroupException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidAutoScalingGroupExceptionSchema)),
          },
        },
      },
      '501': {
        description: 'ThrottlingException',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
        },
      },
      '502': {
        description: 'InvalidUpdateOutdatedInstancesOnlyValueException',
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(InvalidUpdateOutdatedInstancesOnlyValueExceptionSchema),
            ),
          },
        },
      },
      '503': {
        description: 'InvalidIgnoreApplicationStopFailuresValueException',
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(InvalidIgnoreApplicationStopFailuresValueExceptionSchema),
            ),
          },
        },
      },
      '504': {
        description: 'InvalidGitHubAccountTokenException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidGitHubAccountTokenExceptionSchema)),
          },
        },
      },
      '505': {
        description: 'InvalidTrafficRoutingConfigurationException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidTrafficRoutingConfigurationExceptionSchema)),
          },
        },
      },
    },
  }),
  validator(
    'header',
    toStandardSchemaV1(
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
        'x-amz-target': Type.Literal('CodeDeploy_20141006.CreateDeployment'),
      }),
    ),
  ),
  validator('json', toStandardSchemaV1(CreateDeploymentInputSchema)),
  (c) => { throw new Error('Not implemented') },
)
