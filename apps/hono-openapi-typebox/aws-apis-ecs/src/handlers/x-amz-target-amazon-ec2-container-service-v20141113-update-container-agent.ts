import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ServerExceptionSchema,
  ClientExceptionSchema,
  InvalidParameterExceptionSchema,
  UpdateInProgressExceptionSchema,
  ClusterNotFoundExceptionSchema,
  UpdateContainerAgentResponseSchema,
  UpdateContainerAgentRequestSchema,
  NoUpdateAvailableExceptionSchema,
  MissingVersionExceptionSchema,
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

export const xAmzTargetAmazonEc2ContainerServiceV20141113UpdateContainerAgentHandler =
  new Hono().post(
    '/#X-Amz-Target=AmazonEC2ContainerServiceV20141113.UpdateContainerAgent',
    describeRoute({
      operationId: 'UpdateContainerAgent',
      description:
        '<p>Updates the Amazon ECS container agent on a specified container instance. Updating the Amazon ECS container agent doesn\'t interrupt running tasks or services on the container instance. The process for updating the agent differs depending on whether your container instance was launched with the Amazon ECS-optimized AMI or another operating system.</p> <note> <p>The <code>UpdateContainerAgent</code> API isn\'t supported for container instances using the Amazon ECS-optimized Amazon Linux 2 (arm64) AMI. To update the container agent, you can update the <code>ecs-init</code> package. This updates the agent. For more information, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/agent-update-ecs-ami.html">Updating the Amazon ECS container agent</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.</p> </note> <note> <p>Agent updates with the <code>UpdateContainerAgent</code> API operation do not apply to Windows container instances. We recommend that you launch new container instances to update the agent version in your Windows clusters.</p> </note> <p>The <code>UpdateContainerAgent</code> API requires an Amazon ECS-optimized AMI or Amazon Linux AMI with the <code>ecs-init</code> service installed and running. For help updating the Amazon ECS container agent on other operating systems, see <a href="https://docs.aws.amazon.com/AmazonECS/latest/developerguide/ecs-agent-update.html#manually_update_agent">Manually updating the Amazon ECS container agent</a> in the <i>Amazon Elastic Container Service Developer Guide</i>.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UpdateContainerAgentResponseSchema)),
            },
          },
        },
        '480': {
          description: 'ServerException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ServerExceptionSchema)) },
          },
        },
        '481': {
          description: 'ClientException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ClientExceptionSchema)) },
          },
        },
        '482': {
          description: 'InvalidParameterException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidParameterExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ClusterNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ClusterNotFoundExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'UpdateInProgressException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UpdateInProgressExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'NoUpdateAvailableException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(NoUpdateAvailableExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'MissingVersionException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(MissingVersionExceptionSchema)),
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
          'x-amz-target': Type.Literal('AmazonEC2ContainerServiceV20141113.UpdateContainerAgent'),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(UpdateContainerAgentRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
