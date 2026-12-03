import { Elysia } from 'elysia'
import {
  ArnSchema,
  ClientExceptionSchema,
  ClientTokenSchema,
  ImportVmImageResponseSchema,
  NonEmptyStringSchema,
  ServiceExceptionSchema,
  ServiceUnavailableExceptionSchema,
  TagValueSchema,
} from '../../components/schemas'
import { ImportvmimageModel } from './model'

export const importvmimage = new Elysia()
  .model({
    Arn: ArnSchema,
    ClientException: ClientExceptionSchema,
    ClientToken: ClientTokenSchema,
    ImportVmImageResponse: ImportVmImageResponseSchema,
    NonEmptyString: NonEmptyStringSchema,
    ServiceException: ServiceExceptionSchema,
    ServiceUnavailableException: ServiceUnavailableExceptionSchema,
    TagValue: TagValueSchema,
  })
  .put('/ImportVmImage', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ImportvmimageModel.ImportVmImageHeaders,
    body: ImportvmimageModel.ImportVmImageBody,
    response: {
      200: 'ImportVmImageResponse',
      480: 'ServiceException',
      481: 'ClientException',
      482: 'ServiceUnavailableException',
    },
    detail: {
      tags: [],
      description:
        '<p>When you export your virtual machine (VM) from its virtualization environment, that process creates a set of one or more disk container files that act as snapshots of your VM’s environment, settings, and data. The Amazon EC2 API <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_ImportImage.html">ImportImage</a> action uses those files to import your VM and create an AMI. To import using the CLI command, see <a href="https://docs.aws.amazon.com/cli/latest/reference/ec2/import-image.html">import-image</a> </p> <p>You can reference the task ID from the VM import to pull in the AMI that the import created as the base image for your Image Builder recipe.</p>',
      operationId: 'ImportVmImage',
    },
  })
