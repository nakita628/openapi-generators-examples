import { t, type UnwrapSchema } from 'elysia'
import {
  ApiKeyRestrictionsAllowActionsListSchema,
  ApiKeyRestrictionsAllowReferersListSchema,
  ApiKeyRestrictionsAllowResourcesListSchema,
  StatusSchema,
  TagValueSchema,
} from '../../components/schemas'

export const MetadataModel = {
  CreateKeyHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateKeyBody: t.Object({
    Description: t.Optional(
      t.String({
        minLength: 0,
        maxLength: 1000,
        description: 'An optional description for the API key resource.',
      }),
    ),
    ExpireTime: t.Optional(
      t.Date({
        description:
          'The optional timestamp for when the API key resource will expire in <a href="https://www.iso.org/iso-8601-date-and-time-format.html"> ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code>. One of <code>NoExpiry</code> or <code>ExpireTime</code> must be set.',
      }),
    ),
    KeyName: t.String({
      pattern: '^[-._\\w]+$',
      minLength: 1,
      maxLength: 100,
      description:
        '<p>A custom name for the API key resource.</p> <p>Requirements:</p> <ul> <li> <p>Contain only alphanumeric characters (A–Z, a–z, 0–9), hyphens (-), periods (.), and underscores (_). </p> </li> <li> <p>Must be a unique API key name.</p> </li> <li> <p>No spaces allowed. For example, <code>ExampleAPIKey</code>.</p> </li> </ul>',
    }),
    NoExpiry: t.Optional(
      t.Boolean({
        description:
          'Optionally set to <code>true</code> to set no expiration time for the API key. One of <code>NoExpiry</code> or <code>ExpireTime</code> must be set.',
      }),
    ),
    Restrictions: t.Object(
      {
        AllowActions: t.Optional(
          t.Intersect([ApiKeyRestrictionsAllowActionsListSchema, t.Unknown()]),
        ),
        AllowReferers: t.Optional(
          t.Intersect([ApiKeyRestrictionsAllowReferersListSchema, t.Unknown()]),
        ),
        AllowResources: t.Optional(
          t.Intersect([ApiKeyRestrictionsAllowResourcesListSchema, t.Unknown()]),
        ),
      },
      {
        description:
          'API Restrictions on the allowed actions, resources, and referers for an API key resource.',
      },
    ),
    Tags: t.Optional(
      t.Record(t.String(), TagValueSchema, {
        minProperties: 0,
        maxProperties: 50,
        description:
          '<p>Applies one or more tags to the map resource. A tag is a key-value pair that helps manage, identify, search, and filter your resources by labelling them.</p> <p>Format: <code>"key" : "value"</code> </p> <p>Restrictions:</p> <ul> <li> <p>Maximum 50 tags per resource</p> </li> <li> <p>Each resource tag must be unique with a maximum of one value.</p> </li> <li> <p>Maximum key length: 128 Unicode characters in UTF-8</p> </li> <li> <p>Maximum value length: 256 Unicode characters in UTF-8</p> </li> <li> <p>Can use alphanumeric characters (A–Z, a–z, 0–9), and the following characters: + - = . _ : / @. </p> </li> <li> <p>Cannot use "aws:" as a prefix for a key.</p> </li> </ul>',
      }),
    ),
  }),
  DescribeKeyParams: t.Object({
    KeyName: t.String({ pattern: '^[-._\\w]+$', minLength: 1, maxLength: 100 }),
  }),
  DescribeKeyHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DeleteKeyParams: t.Object({
    KeyName: t.String({ pattern: '^[-._\\w]+$', minLength: 1, maxLength: 100 }),
  }),
  DeleteKeyHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateKeyParams: t.Object({
    KeyName: t.String({ pattern: '^[-._\\w]+$', minLength: 1, maxLength: 100 }),
  }),
  UpdateKeyHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateKeyBody: t.Object({
    Description: t.Optional(
      t.String({
        minLength: 0,
        maxLength: 1000,
        description: 'Updates the description for the API key resource.',
      }),
    ),
    ExpireTime: t.Optional(
      t.Date({
        description:
          'Updates the timestamp for when the API key resource will expire in <a href="https://www.iso.org/iso-8601-date-and-time-format.html"> ISO 8601</a> format: <code>YYYY-MM-DDThh:mm:ss.sssZ</code>. ',
      }),
    ),
    ForceUpdate: t.Optional(
      t.Boolean({
        description:
          '<p>The boolean flag to be included for updating <code>ExpireTime</code> or <code>Restrictions</code> details.</p> <p>Must be set to <code>true</code> to update an API key resource that has been used in the past 7 days.</p> <p> <code>False</code> if force update is not preferred</p> <p>Default value: <code>False</code> </p>',
      }),
    ),
    NoExpiry: t.Optional(
      t.Boolean({
        description:
          'Whether the API key should expire. Set to <code>true</code> to set the API key to have no expiration time.',
      }),
    ),
    Restrictions: t.Optional(
      t.Object(
        {
          AllowActions: t.Optional(
            t.Intersect([ApiKeyRestrictionsAllowActionsListSchema, t.Unknown()]),
          ),
          AllowReferers: t.Optional(
            t.Intersect([ApiKeyRestrictionsAllowReferersListSchema, t.Unknown()]),
          ),
          AllowResources: t.Optional(
            t.Intersect([ApiKeyRestrictionsAllowResourcesListSchema, t.Unknown()]),
          ),
        },
        {
          description:
            'API Restrictions on the allowed actions, resources, and referers for an API key resource.',
        },
      ),
    ),
  }),
  ListKeysQuery: t.Object({
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListKeysHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListKeysBody: t.Object({
    Filter: t.Optional(
      t.Object(
        { KeyStatus: t.Optional(t.Intersect([StatusSchema, t.Unknown()])) },
        { description: 'Options for filtering API keys.' },
      ),
    ),
    MaxResults: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 100,
        description:
          '<p>An optional limit for the number of resources returned in a single call. </p> <p>Default value: <code>100</code> </p>',
      }),
    ),
    NextToken: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 2000,
        description:
          '<p>The pagination token specifying which page of results to return in the response. If no token is provided, the default page is the first page. </p> <p>Default value: <code>null</code> </p>',
      }),
    ),
  }),
} as const

export type MetadataModel = {
  [k in keyof typeof MetadataModel]: UnwrapSchema<(typeof MetadataModel)[k]>
}
