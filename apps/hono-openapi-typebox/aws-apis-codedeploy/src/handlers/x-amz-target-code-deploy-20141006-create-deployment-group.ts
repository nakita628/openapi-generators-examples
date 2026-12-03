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

export const xAmzTargetCodeDeploy20141006CreateDeploymentGroupHandler = new Hono().post(
  '/#X-Amz-Target=CodeDeploy_20141006.CreateDeploymentGroup',
  describeRoute({
    operationId: 'CreateDeploymentGroup',
    description: 'Creates a deployment group to which application revisions are deployed.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(CreateDeploymentGroupOutputSchema)),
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
        description: 'DeploymentGroupAlreadyExistsException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(DeploymentGroupAlreadyExistsExceptionSchema)),
          },
        },
      },
      '486': {
        description: 'InvalidEC2TagException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidEC2TagExceptionSchema)),
          },
        },
      },
      '487': {
        description: 'InvalidTagException',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(InvalidTagExceptionSchema)) },
        },
      },
      '488': {
        description: 'InvalidAutoScalingGroupException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidAutoScalingGroupExceptionSchema)),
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
        description: 'RoleRequiredException',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(RoleRequiredExceptionSchema)) },
        },
      },
      '492': {
        description: 'InvalidRoleException',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(InvalidRoleExceptionSchema)) },
        },
      },
      '493': {
        description: 'DeploymentGroupLimitExceededException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(DeploymentGroupLimitExceededExceptionSchema)),
          },
        },
      },
      '494': {
        description: 'LifecycleHookLimitExceededException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(LifecycleHookLimitExceededExceptionSchema)),
          },
        },
      },
      '495': {
        description: 'InvalidTriggerConfigException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidTriggerConfigExceptionSchema)),
          },
        },
      },
      '496': {
        description: 'TriggerTargetsLimitExceededException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(TriggerTargetsLimitExceededExceptionSchema)),
          },
        },
      },
      '497': {
        description: 'InvalidAlarmConfigException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidAlarmConfigExceptionSchema)),
          },
        },
      },
      '498': {
        description: 'AlarmsLimitExceededException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(AlarmsLimitExceededExceptionSchema)),
          },
        },
      },
      '499': {
        description: 'InvalidAutoRollbackConfigException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidAutoRollbackConfigExceptionSchema)),
          },
        },
      },
      '500': {
        description: 'InvalidLoadBalancerInfoException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidLoadBalancerInfoExceptionSchema)),
          },
        },
      },
      '501': {
        description: 'InvalidDeploymentStyleException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidDeploymentStyleExceptionSchema)),
          },
        },
      },
      '502': {
        description: 'InvalidBlueGreenDeploymentConfigurationException',
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(InvalidBlueGreenDeploymentConfigurationExceptionSchema),
            ),
          },
        },
      },
      '503': {
        description: 'InvalidEC2TagCombinationException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidEC2TagCombinationExceptionSchema)),
          },
        },
      },
      '504': {
        description: 'InvalidOnPremisesTagCombinationException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidOnPremisesTagCombinationExceptionSchema)),
          },
        },
      },
      '505': {
        description: 'TagSetListLimitExceededException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(TagSetListLimitExceededExceptionSchema)),
          },
        },
      },
      '506': {
        description: 'InvalidInputException',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(InvalidInputExceptionSchema)) },
        },
      },
      '507': {
        description: 'ThrottlingException',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
        },
      },
      '508': {
        description: 'InvalidECSServiceException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidECSServiceExceptionSchema)),
          },
        },
      },
      '509': {
        description: 'InvalidTargetGroupPairException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidTargetGroupPairExceptionSchema)),
          },
        },
      },
      '510': {
        description: 'ECSServiceMappingLimitExceededException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ECSServiceMappingLimitExceededExceptionSchema)),
          },
        },
      },
      '511': {
        description: 'InvalidTagsToAddException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidTagsToAddExceptionSchema)),
          },
        },
      },
      '512': {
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
        'x-amz-target': Type.Literal('CodeDeploy_20141006.CreateDeploymentGroup'),
      }),
    ),
  ),
  validator('json', toStandardSchemaV1(CreateDeploymentGroupInputSchema)),
  (c) => { throw new Error('Not implemented') },
)
