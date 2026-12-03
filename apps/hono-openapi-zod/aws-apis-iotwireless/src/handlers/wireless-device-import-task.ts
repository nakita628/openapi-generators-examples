import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  TagSchema,
  ValidationExceptionSchema,
  ResourceNotFoundExceptionSchema,
  InternalServerExceptionSchema,
  ThrottlingExceptionSchema,
  ConflictExceptionSchema,
  AccessDeniedExceptionSchema,
  DeleteWirelessDeviceImportTaskResponseSchema,
  GetWirelessDeviceImportTaskResponseSchema,
  StartWirelessDeviceImportTaskResponseSchema,
  DeviceCreationFileSchema,
  RoleSchema,
  UpdateWirelessDeviceImportTaskResponseSchema,
} from '../components'

export const wirelessDeviceImportTaskHandler = new Hono()
  .get(
    '/wireless_device_import_task/:Id',
    describeRoute({
      operationId: 'GetWirelessDeviceImportTask',
      description:
        'Get information about an import task and count of device onboarding summary information for the import task.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(GetWirelessDeviceImportTaskResponseSchema) },
          },
        },
        '480': {
          description: 'ValidationException',
          content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
        },
        '481': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '483': {
          description: 'InternalServerException',
          content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
        },
        '484': {
          description: 'ConflictException',
          content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
        },
        '485': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ Id: z.string().max(256) })),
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/wireless_device_import_task/:Id',
    describeRoute({
      operationId: 'DeleteWirelessDeviceImportTask',
      description: 'Delete an import task.',
      responses: {
        '204': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(DeleteWirelessDeviceImportTaskResponseSchema) },
          },
        },
        '480': {
          description: 'ValidationException',
          content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
        },
        '481': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '483': {
          description: 'InternalServerException',
          content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
        },
        '484': {
          description: 'ConflictException',
          content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
        },
        '485': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ Id: z.string().max(256) })),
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/wireless_device_import_task/:Id',
    describeRoute({
      operationId: 'UpdateWirelessDeviceImportTask',
      description: 'Update an import task to add more devices to the task.',
      responses: {
        '204': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(UpdateWirelessDeviceImportTaskResponseSchema) },
          },
        },
        '480': {
          description: 'ValidationException',
          content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
        },
        '481': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '483': {
          description: 'InternalServerException',
          content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
        },
        '484': {
          description: 'ConflictException',
          content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
        },
        '485': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
      },
    }),
    validator('param', z.object({ Id: z.string().max(256) })),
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
      }),
    ),
    validator(
      'json',
      z.object({
        Sidewalk: z
          .object({
            DeviceCreationFile: z
              .intersection(
                DeviceCreationFileSchema,
                z
                  .any()
                  .meta({
                    description:
                      "The CSV file contained in an S3 bucket that's used for appending devices to an existing import task.",
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Sidewalk object information for updating an import task.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/wireless_device_import_task',
    describeRoute({
      operationId: 'StartWirelessDeviceImportTask',
      description:
        'Start import task for provisioning Sidewalk devices in bulk using an S3 CSV file.',
      responses: {
        '201': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(StartWirelessDeviceImportTaskResponseSchema) },
          },
        },
        '480': {
          description: 'ValidationException',
          content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
        },
        '481': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '483': {
          description: 'InternalServerException',
          content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
        },
        '484': {
          description: 'ConflictException',
          content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
        },
        '485': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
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
      }),
    ),
    validator(
      'json',
      z.object({
        DestinationName: z
          .string()
          .regex(/[a-zA-Z0-9-_]+/)
          .max(128)
          .meta({
            description:
              'The name of the Sidewalk destination that describes the IoT rule to route messages from the devices in the import task that are onboarded to AWS IoT Wireless.',
          }),
        ClientRequestToken: z
          .string()
          .regex(/^[a-zA-Z0-9-_]+$/)
          .min(1)
          .max(64)
          .meta({
            description:
              'Each resource must have a unique client request token. If you try to create a new resource with the same token as a resource that already exists, an exception occurs. If you omit this value, AWS SDKs will automatically generate a unique client request.',
          })
          .exactOptional(),
        Tags: z
          .array(TagSchema)
          .min(0)
          .max(200)
          .meta({
            description:
              'The tag to attach to the specified resource. Tags are metadata that you can use to manage a resource.',
          })
          .exactOptional(),
        Sidewalk: z
          .object({
            DeviceCreationFile: z
              .intersection(
                DeviceCreationFileSchema,
                z
                  .any()
                  .meta({
                    description:
                      "The CSV file contained in an S3 bucket that's used for adding devices to an import task.",
                  }),
              )
              .exactOptional(),
            Role: z
              .intersection(
                RoleSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The IAM role that allows AWS IoT Wireless to access the CSV file in the S3 bucket.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Information about an import task created for bulk provisioning.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
