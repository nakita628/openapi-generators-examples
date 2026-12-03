import { t, type UnwrapSchema } from 'elysia'
import { BillingGroupDescriptionSchema, TagSchema } from '../../components/schemas'

export const BillingGroupsModel = {
  AddThingToBillingGroupHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  AddThingToBillingGroupBody: t.Object({
    billingGroupName: t.Optional(
      t.String({
        pattern: '[a-zA-Z0-9:_-]+',
        minLength: 1,
        maxLength: 128,
        description:
          '<p>The name of the billing group.</p> <note> <p>This call is asynchronous. It might take several seconds for the detachment to propagate.</p> </note>',
      }),
    ),
    billingGroupArn: t.Optional(t.String({ description: 'The ARN of the billing group.' })),
    thingName: t.Optional(
      t.String({
        pattern: '[a-zA-Z0-9:_-]+',
        minLength: 1,
        maxLength: 128,
        description: 'The name of the thing to be added to the billing group.',
      }),
    ),
    thingArn: t.Optional(
      t.String({ description: 'The ARN of the thing to be added to the billing group.' }),
    ),
  }),
  DescribeBillingGroupParams: t.Object({
    billingGroupName: t.String({ pattern: '[a-zA-Z0-9:_-]+', minLength: 1, maxLength: 128 }),
  }),
  DescribeBillingGroupHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateBillingGroupParams: t.Object({
    billingGroupName: t.String({ pattern: '[a-zA-Z0-9:_-]+', minLength: 1, maxLength: 128 }),
  }),
  CreateBillingGroupHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateBillingGroupBody: t.Object({
    billingGroupProperties: t.Optional(
      t.Object(
        {
          billingGroupDescription: t.Optional(
            t.Intersect([BillingGroupDescriptionSchema, t.Unknown()]),
          ),
        },
        { description: 'The properties of a billing group.' },
      ),
    ),
    tags: t.Optional(
      t.Array(TagSchema, {
        description: 'Metadata which can be used to manage the billing group.',
      }),
    ),
  }),
  DeleteBillingGroupParams: t.Object({
    billingGroupName: t.String({ pattern: '[a-zA-Z0-9:_-]+', minLength: 1, maxLength: 128 }),
  }),
  DeleteBillingGroupQuery: t.Object({
    expectedVersion: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  DeleteBillingGroupHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateBillingGroupParams: t.Object({
    billingGroupName: t.String({ pattern: '[a-zA-Z0-9:_-]+', minLength: 1, maxLength: 128 }),
  }),
  UpdateBillingGroupHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateBillingGroupBody: t.Object({
    billingGroupProperties: t.Object(
      {
        billingGroupDescription: t.Optional(
          t.Intersect([BillingGroupDescriptionSchema, t.Unknown()]),
        ),
      },
      { description: 'The properties of a billing group.' },
    ),
    expectedVersion: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'The expected version of the billing group. If the version of the billing group does not match the expected version specified in the request, the <code>UpdateBillingGroup</code> request is rejected with a <code>VersionConflictException</code>.',
      }),
    ),
  }),
  ListBillingGroupsQuery: t.Object({
    nextToken: t.Optional(t.String()),
    maxResults: t.Optional(t.Integer({ minimum: 1, maximum: 250 })),
    namePrefixFilter: t.Optional(
      t.String({ pattern: '[a-zA-Z0-9:_-]+', minLength: 1, maxLength: 128 }),
    ),
  }),
  ListBillingGroupsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListThingsInBillingGroupParams: t.Object({
    billingGroupName: t.String({ pattern: '[a-zA-Z0-9:_-]+', minLength: 1, maxLength: 128 }),
  }),
  ListThingsInBillingGroupQuery: t.Object({
    nextToken: t.Optional(t.String()),
    maxResults: t.Optional(t.Integer({ minimum: 1, maximum: 250 })),
  }),
  ListThingsInBillingGroupHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  RemoveThingFromBillingGroupHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  RemoveThingFromBillingGroupBody: t.Object({
    billingGroupName: t.Optional(
      t.String({
        pattern: '[a-zA-Z0-9:_-]+',
        minLength: 1,
        maxLength: 128,
        description: 'The name of the billing group.',
      }),
    ),
    billingGroupArn: t.Optional(t.String({ description: 'The ARN of the billing group.' })),
    thingName: t.Optional(
      t.String({
        pattern: '[a-zA-Z0-9:_-]+',
        minLength: 1,
        maxLength: 128,
        description: 'The name of the thing to be removed from the billing group.',
      }),
    ),
    thingArn: t.Optional(
      t.String({ description: 'The ARN of the thing to be removed from the billing group.' }),
    ),
  }),
} as const

export type BillingGroupsModel = {
  [k in keyof typeof BillingGroupsModel]: UnwrapSchema<(typeof BillingGroupsModel)[k]>
}
