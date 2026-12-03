import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    validator('param', v.object({ Id: v.pipe(v.string(), v.maxCodePoints(256)) })),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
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
    validator('param', v.object({ Id: v.pipe(v.string(), v.maxCodePoints(256)) })),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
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
    validator('param', v.object({ Id: v.pipe(v.string(), v.maxCodePoints(256)) })),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    validator(
      'json',
      v.object({
        Sidewalk: v.pipe(
          v.partial(
            v.object({
              DeviceCreationFile: v.intersect([
                DeviceCreationFileSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    "The CSV file contained in an S3 bucket that's used for appending devices to an existing import task.",
                  ),
                ),
              ]),
            }),
          ),
          v.description('Sidewalk object information for updating an import task.'),
        ),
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
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    validator(
      'json',
      v.object({
        DestinationName: v.pipe(
          v.pipe(v.string(), v.regex(/[a-zA-Z0-9-_]+/), v.maxCodePoints(128)),
          v.description(
            'The name of the Sidewalk destination that describes the IoT rule to route messages from the devices in the import task that are onboarded to AWS IoT Wireless.',
          ),
        ),
        ClientRequestToken: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^[a-zA-Z0-9-_]+$/),
              v.minCodePoints(1),
              v.maxCodePoints(64),
            ),
            v.description(
              'Each resource must have a unique client request token. If you try to create a new resource with the same token as a resource that already exists, an exception occurs. If you omit this value, AWS SDKs will automatically generate a unique client request.',
            ),
          ),
        ),
        Tags: v.optional(
          v.pipe(
            v.pipe(v.array(TagSchema), v.minLength(0), v.maxLength(200)),
            v.description(
              'The tag to attach to the specified resource. Tags are metadata that you can use to manage a resource.',
            ),
          ),
        ),
        Sidewalk: v.pipe(
          v.partial(
            v.object({
              DeviceCreationFile: v.intersect([
                DeviceCreationFileSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    "The CSV file contained in an S3 bucket that's used for adding devices to an import task.",
                  ),
                ),
              ]),
              Role: v.intersect([
                RoleSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The IAM role that allows AWS IoT Wireless to access the CSV file in the S3 bucket.',
                  ),
                ),
              ]),
            }),
          ),
          v.description('Information about an import task created for bulk provisioning.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
