import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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

export const xAmzTargetCodeDeploy20141006UpdateDeploymentGroupHandler = new Hono().post(
  '/#X-Amz-Target=CodeDeploy_20141006.UpdateDeploymentGroup',
  describeRoute({
    operationId: 'UpdateDeploymentGroup',
    description: 'Changes information about a deployment group.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(UpdateDeploymentGroupOutputSchema)),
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
        description: 'InvalidDeploymentGroupNameException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidDeploymentGroupNameExceptionSchema)),
          },
        },
      },
      '484': {
        description: 'DeploymentGroupAlreadyExistsException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(DeploymentGroupAlreadyExistsExceptionSchema)),
          },
        },
      },
      '485': {
        description: 'DeploymentGroupNameRequiredException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(DeploymentGroupNameRequiredExceptionSchema)),
          },
        },
      },
      '486': {
        description: 'DeploymentGroupDoesNotExistException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(DeploymentGroupDoesNotExistExceptionSchema)),
          },
        },
      },
      '487': {
        description: 'InvalidEC2TagException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidEC2TagExceptionSchema)),
          },
        },
      },
      '488': {
        description: 'InvalidTagException',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(InvalidTagExceptionSchema)) },
        },
      },
      '489': {
        description: 'InvalidAutoScalingGroupException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidAutoScalingGroupExceptionSchema)),
          },
        },
      },
      '490': {
        description: 'InvalidDeploymentConfigNameException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidDeploymentConfigNameExceptionSchema)),
          },
        },
      },
      '491': {
        description: 'DeploymentConfigDoesNotExistException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(DeploymentConfigDoesNotExistExceptionSchema)),
          },
        },
      },
      '492': {
        description: 'InvalidRoleException',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(InvalidRoleExceptionSchema)) },
        },
      },
      '493': {
        description: 'LifecycleHookLimitExceededException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(LifecycleHookLimitExceededExceptionSchema)),
          },
        },
      },
      '494': {
        description: 'InvalidTriggerConfigException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidTriggerConfigExceptionSchema)),
          },
        },
      },
      '495': {
        description: 'TriggerTargetsLimitExceededException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(TriggerTargetsLimitExceededExceptionSchema)),
          },
        },
      },
      '496': {
        description: 'InvalidAlarmConfigException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidAlarmConfigExceptionSchema)),
          },
        },
      },
      '497': {
        description: 'AlarmsLimitExceededException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(AlarmsLimitExceededExceptionSchema)),
          },
        },
      },
      '498': {
        description: 'InvalidAutoRollbackConfigException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidAutoRollbackConfigExceptionSchema)),
          },
        },
      },
      '499': {
        description: 'InvalidLoadBalancerInfoException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidLoadBalancerInfoExceptionSchema)),
          },
        },
      },
      '500': {
        description: 'InvalidDeploymentStyleException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidDeploymentStyleExceptionSchema)),
          },
        },
      },
      '501': {
        description: 'InvalidBlueGreenDeploymentConfigurationException',
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(InvalidBlueGreenDeploymentConfigurationExceptionSchema),
            ),
          },
        },
      },
      '502': {
        description: 'InvalidEC2TagCombinationException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidEC2TagCombinationExceptionSchema)),
          },
        },
      },
      '503': {
        description: 'InvalidOnPremisesTagCombinationException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidOnPremisesTagCombinationExceptionSchema)),
          },
        },
      },
      '504': {
        description: 'TagSetListLimitExceededException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(TagSetListLimitExceededExceptionSchema)),
          },
        },
      },
      '505': {
        description: 'InvalidInputException',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(InvalidInputExceptionSchema)) },
        },
      },
      '506': {
        description: 'ThrottlingException',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
        },
      },
      '507': {
        description: 'InvalidECSServiceException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidECSServiceExceptionSchema)),
          },
        },
      },
      '508': {
        description: 'InvalidTargetGroupPairException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidTargetGroupPairExceptionSchema)),
          },
        },
      },
      '509': {
        description: 'ECSServiceMappingLimitExceededException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ECSServiceMappingLimitExceededExceptionSchema)),
          },
        },
      },
      '510': {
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
        'x-amz-target': Type.Literal('CodeDeploy_20141006.UpdateDeploymentGroup'),
      }),
    ),
  ),
  validator('json', toStandardSchemaV1(UpdateDeploymentGroupInputSchema)),
  (c) => { throw new Error('Not implemented') },
)
