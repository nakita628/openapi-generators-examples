import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  CloudTrailARNInvalidExceptionSchema,
  InvalidTrailNameExceptionSchema,
  UnsupportedOperationExceptionSchema,
  OperationNotPermittedExceptionSchema,
  NotOrganizationMasterAccountExceptionSchema,
  NoManagementAccountSLRExistsExceptionSchema,
  InvalidEventSelectorsExceptionSchema,
  InsufficientDependencyServiceAccessPermissionExceptionSchema,
  TrailNotFoundExceptionSchema,
  InvalidHomeRegionExceptionSchema,
  PutEventSelectorsResponseSchema,
  PutEventSelectorsRequestSchema,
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

export const xAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101PutEventSelectorsHandler =
  new Hono().post(
    '/#X-Amz-Target=com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.PutEventSelectors',
    describeRoute({
      operationId: 'PutEventSelectors',
      description:
        '<p>Configures an event selector or advanced event selectors for your trail. Use event selectors or advanced event selectors to specify management and data event settings for your trail. By default, trails created without specific event selectors are configured to log all read and write management events, and no data events.</p> <p>When an event occurs in your account, CloudTrail evaluates the event selectors or advanced event selectors in all trails. For each trail, if the event matches any event selector, the trail processes and logs the event. If the event doesn\'t match any event selector, the trail doesn\'t log the event.</p> <p>Example</p> <ol> <li> <p>You create an event selector for a trail and specify that you want write-only events.</p> </li> <li> <p>The EC2 <code>GetConsoleOutput</code> and <code>RunInstances</code> API operations occur in your account.</p> </li> <li> <p>CloudTrail evaluates whether the events match your event selectors.</p> </li> <li> <p>The <code>RunInstances</code> is a write-only event and it matches your event selector. The trail logs the event.</p> </li> <li> <p>The <code>GetConsoleOutput</code> is a read-only event that doesn\'t match your event selector. The trail doesn\'t log the event. </p> </li> </ol> <p>The <code>PutEventSelectors</code> operation must be called from the region in which the trail was created; otherwise, an <code>InvalidHomeRegionException</code> exception is thrown.</p> <p>You can configure up to five event selectors for each trail. For more information, see <a href="https://docs.aws.amazon.com/awscloudtrail/latest/userguide/logging-management-events-with-cloudtrail.html">Logging management events for trails </a>, <a href="https://docs.aws.amazon.com/awscloudtrail/latest/userguide/logging-data-events-with-cloudtrail.html">Logging data events for trails </a>, and <a href="https://docs.aws.amazon.com/awscloudtrail/latest/userguide/WhatIsCloudTrail-Limits.html">Quotas in CloudTrail</a> in the <i>CloudTrail User Guide</i>.</p> <p>You can add advanced event selectors, and conditions for your advanced event selectors, up to a maximum of 500 values for all conditions and selectors on a trail. You can use either <code>AdvancedEventSelectors</code> or <code>EventSelectors</code>, but not both. If you apply <code>AdvancedEventSelectors</code> to a trail, any existing <code>EventSelectors</code> are overwritten. For more information about advanced event selectors, see <a href="https://docs.aws.amazon.com/awscloudtrail/latest/userguide/logging-data-events-with-cloudtrail.html">Logging data events for trails</a> in the <i>CloudTrail User Guide</i>.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PutEventSelectorsResponseSchema)),
            },
          },
        },
        '480': {
          description: 'TrailNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TrailNotFoundExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidTrailNameException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidTrailNameExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'CloudTrailARNInvalidException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CloudTrailARNInvalidExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'InvalidHomeRegionException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidHomeRegionExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'InvalidEventSelectorsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidEventSelectorsExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'UnsupportedOperationException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnsupportedOperationExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'OperationNotPermittedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(OperationNotPermittedExceptionSchema)),
            },
          },
        },
        '487': {
          description: 'NotOrganizationMasterAccountException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(NotOrganizationMasterAccountExceptionSchema)),
            },
          },
        },
        '488': {
          description: 'NoManagementAccountSLRExistsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(NoManagementAccountSLRExistsExceptionSchema)),
            },
          },
        },
        '489': {
          description: 'InsufficientDependencyServiceAccessPermissionException',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(InsufficientDependencyServiceAccessPermissionExceptionSchema),
              ),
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
          'x-amz-target': Type.Literal(
            'com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.PutEventSelectors',
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(PutEventSelectorsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
