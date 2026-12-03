import { t, type UnwrapSchema } from 'elysia'
import {
  AttributesSchema,
  DetailsValueSchema,
  FlagSchema,
  ValueSchema,
} from '../../components/schemas'

export const ThingsModel = {
  AttachThingPrincipalParams: t.Object({
    thingName: t.String({ pattern: '[a-zA-Z0-9:_-]+', minLength: 1, maxLength: 128 }),
  }),
  AttachThingPrincipalHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amzn-principal': t.String(),
  }),
  DetachThingPrincipalParams: t.Object({
    thingName: t.String({ pattern: '[a-zA-Z0-9:_-]+', minLength: 1, maxLength: 128 }),
  }),
  DetachThingPrincipalHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amzn-principal': t.String(),
  }),
  CancelJobExecutionParams: t.Object({
    jobId: t.String({ pattern: '[a-zA-Z0-9_-]+', minLength: 1, maxLength: 64 }),
    thingName: t.String({ pattern: '[a-zA-Z0-9:_-]+', minLength: 1, maxLength: 128 }),
  }),
  CancelJobExecutionQuery: t.Object({ force: t.Optional(t.Boolean()) }),
  CancelJobExecutionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CancelJobExecutionBody: t.Object({
    expectedVersion: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          '(Optional) The expected current version of the job execution. Each time you update the job execution, its version is incremented. If the version of the job execution stored in Jobs does not match, the update is rejected with a VersionMismatch error, and an ErrorResponse that contains the current job execution status data is returned. (This makes it unnecessary to perform a separate DescribeJobExecution request in order to obtain the job execution status data.)',
      }),
    ),
    statusDetails: t.Optional(
      t.Record(t.String(), DetailsValueSchema, {
        description:
          'A collection of name/value pairs that describe the status of the job execution. If not specified, the statusDetails are unchanged. You can specify at most 10 name/value pairs.',
      }),
    ),
  }),
  DescribeThingParams: t.Object({
    thingName: t.String({ pattern: '[a-zA-Z0-9:_-]+', minLength: 1, maxLength: 128 }),
  }),
  DescribeThingHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateThingParams: t.Object({
    thingName: t.String({ pattern: '[a-zA-Z0-9:_-]+', minLength: 1, maxLength: 128 }),
  }),
  CreateThingHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateThingBody: t.Object({
    thingTypeName: t.Optional(
      t.String({
        pattern: '[a-zA-Z0-9:_-]+',
        minLength: 1,
        maxLength: 128,
        description: 'The name of the thing type associated with the new thing.',
      }),
    ),
    attributePayload: t.Optional(
      t.Object(
        {
          attributes: t.Optional(t.Intersect([AttributesSchema, t.Unknown()])),
          merge: t.Optional(t.Intersect([FlagSchema, t.Unknown()])),
        },
        { description: 'The attribute payload.' },
      ),
    ),
    billingGroupName: t.Optional(
      t.String({
        pattern: '[a-zA-Z0-9:_-]+',
        minLength: 1,
        maxLength: 128,
        description: 'The name of the billing group the thing will be added to.',
      }),
    ),
  }),
  DeleteThingParams: t.Object({
    thingName: t.String({ pattern: '[a-zA-Z0-9:_-]+', minLength: 1, maxLength: 128 }),
  }),
  DeleteThingQuery: t.Object({
    expectedVersion: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  DeleteThingHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateThingParams: t.Object({
    thingName: t.String({ pattern: '[a-zA-Z0-9:_-]+', minLength: 1, maxLength: 128 }),
  }),
  UpdateThingHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateThingBody: t.Object({
    thingTypeName: t.Optional(
      t.String({
        pattern: '[a-zA-Z0-9:_-]+',
        minLength: 1,
        maxLength: 128,
        description: 'The name of the thing type.',
      }),
    ),
    attributePayload: t.Optional(
      t.Object(
        {
          attributes: t.Optional(t.Intersect([AttributesSchema, t.Unknown()])),
          merge: t.Optional(t.Intersect([FlagSchema, t.Unknown()])),
        },
        { description: 'The attribute payload.' },
      ),
    ),
    expectedVersion: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'The expected version of the thing record in the registry. If the version of the record in the registry does not match the expected version specified in the request, the <code>UpdateThing</code> request is rejected with a <code>VersionConflictException</code>.',
      }),
    ),
    removeThingType: t.Optional(
      t.Boolean({
        description: 'Remove a thing type association. If <b>true</b>, the association is removed.',
      }),
    ),
  }),
  DeleteJobExecutionParams: t.Object({
    jobId: t.String({ pattern: '[a-zA-Z0-9_-]+', minLength: 1, maxLength: 64 }),
    thingName: t.String({ pattern: '[a-zA-Z0-9:_-]+', minLength: 1, maxLength: 128 }),
    executionNumber: t.Integer({ maximum: 9007199254740991 }),
  }),
  DeleteJobExecutionQuery: t.Object({
    force: t.Optional(t.Boolean()),
    namespaceId: t.Optional(t.String({ pattern: '[a-zA-Z0-9_-]+' })),
  }),
  DeleteJobExecutionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DescribeJobExecutionParams: t.Object({
    jobId: t.String({ pattern: '[a-zA-Z0-9_-]+', minLength: 1, maxLength: 64 }),
    thingName: t.String({ pattern: '[a-zA-Z0-9:_-]+', minLength: 1, maxLength: 128 }),
  }),
  DescribeJobExecutionQuery: t.Object({
    executionNumber: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  DescribeJobExecutionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListJobExecutionsForThingParams: t.Object({
    thingName: t.String({ pattern: '[a-zA-Z0-9:_-]+', minLength: 1, maxLength: 128 }),
  }),
  ListJobExecutionsForThingQuery: t.Object({
    status: t.Optional(
      t.UnionEnum(
        [
          'QUEUED',
          'IN_PROGRESS',
          'SUCCEEDED',
          'FAILED',
          'TIMED_OUT',
          'REJECTED',
          'REMOVED',
          'CANCELED',
        ],
        { default: undefined },
      ),
    ),
    namespaceId: t.Optional(t.String({ pattern: '[a-zA-Z0-9_-]+' })),
    maxResults: t.Optional(t.Integer({ minimum: 1, maximum: 250 })),
    nextToken: t.Optional(t.String()),
    jobId: t.Optional(t.String({ pattern: '[a-zA-Z0-9_-]+', minLength: 1, maxLength: 64 })),
  }),
  ListJobExecutionsForThingHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListThingGroupsForThingParams: t.Object({
    thingName: t.String({ pattern: '[a-zA-Z0-9:_-]+', minLength: 1, maxLength: 128 }),
  }),
  ListThingGroupsForThingQuery: t.Object({
    nextToken: t.Optional(t.String()),
    maxResults: t.Optional(t.Integer({ minimum: 1, maximum: 250 })),
  }),
  ListThingGroupsForThingHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListThingPrincipalsParams: t.Object({
    thingName: t.String({ pattern: '[a-zA-Z0-9:_-]+', minLength: 1, maxLength: 128 }),
  }),
  ListThingPrincipalsQuery: t.Object({
    nextToken: t.Optional(t.String()),
    maxResults: t.Optional(t.Integer({ minimum: 1, maximum: 250 })),
  }),
  ListThingPrincipalsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListThingsQuery: t.Object({
    nextToken: t.Optional(t.String()),
    maxResults: t.Optional(t.Integer({ minimum: 1, maximum: 250 })),
    attributeName: t.Optional(t.String({ pattern: '[a-zA-Z0-9_.,@/:#-]+', maxLength: 128 })),
    attributeValue: t.Optional(t.String({ pattern: '[a-zA-Z0-9_.,@/:#-]*', maxLength: 800 })),
    thingTypeName: t.Optional(
      t.String({ pattern: '[a-zA-Z0-9:_-]+', minLength: 1, maxLength: 128 }),
    ),
    usePrefixAttributeValue: t.Optional(t.Boolean()),
  }),
  ListThingsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  RegisterThingHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  RegisterThingBody: t.Object({
    templateBody: t.String({
      pattern: '[\\s\\S]*',
      minLength: 0,
      maxLength: 10240,
      description:
        'The provisioning template. See <a href="https://docs.aws.amazon.com/iot/latest/developerguide/provision-w-cert.html">Provisioning Devices That Have Device Certificates</a> for more information.',
    }),
    parameters: t.Optional(
      t.Record(t.String(), ValueSchema, {
        description:
          'The parameters for provisioning a thing. See <a href="https://docs.aws.amazon.com/iot/latest/developerguide/provision-template.html">Provisioning Templates</a> for more information.',
      }),
    ),
  }),
} as const

export type ThingsModel = { [k in keyof typeof ThingsModel]: UnwrapSchema<(typeof ThingsModel)[k]> }
