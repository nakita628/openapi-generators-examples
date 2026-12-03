import { t, type UnwrapSchema } from 'elysia'
import { ChimeArnSchema, TagSchema } from '../../components/schemas'

export const ChannelsModel = {
  BatchCreateChannelMembershipParams: t.Object({
    channelArn: t.String({
      pattern:
        'arn:[a-z0-9-\\.]{1,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[^/].{0,1023}',
      minLength: 5,
      maxLength: 1600,
    }),
  }),
  BatchCreateChannelMembershipQuery: t.Object({ operation: t.Literal('batch-create') }),
  BatchCreateChannelMembershipHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-chime-bearer': t.Optional(
      t.String({
        pattern:
          'arn:[a-z0-9-\\.]{1,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[^/].{0,1023}',
        minLength: 5,
        maxLength: 1600,
      }),
    ),
  }),
  BatchCreateChannelMembershipBody: t.Object({
    Type: t.Optional(
      t.UnionEnum(['DEFAULT', 'HIDDEN'], {
        description:
          'The membership type of a user, <code>DEFAULT</code> or <code>HIDDEN</code>. Default members are always returned as part of <code>ListChannelMemberships</code>. Hidden members are only returned if the type filter in <code>ListChannelMemberships</code> equals <code>HIDDEN</code>. Otherwise hidden members are not returned. This is only supported by moderators.',
        default: undefined,
      }),
    ),
    MemberArns: t.Array(ChimeArnSchema, {
      minItems: 1,
      maxItems: 100,
      description: 'The ARNs of the members you want to add to the channel.',
    }),
  }),
  CreateChannelHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-chime-bearer': t.Optional(
      t.String({
        pattern:
          'arn:[a-z0-9-\\.]{1,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[^/].{0,1023}',
        minLength: 5,
        maxLength: 1600,
      }),
    ),
  }),
  CreateChannelBody: t.Object({
    AppInstanceArn: t.String({
      pattern:
        'arn:[a-z0-9-\\.]{1,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[^/].{0,1023}',
      minLength: 5,
      maxLength: 1600,
      description: 'The ARN of the channel request.',
    }),
    Name: t.String({
      pattern:
        '[\\u0009\\u000A\\u000D\\u0020-\\u007E\\u0085\\u00A0-\\uD7FF\\uE000-\\uFFFD\\u10000-\\u10FFFF]*',
      minLength: 1,
      maxLength: 256,
      description: 'The name of the channel.',
    }),
    Mode: t.Optional(
      t.UnionEnum(['UNRESTRICTED', 'RESTRICTED'], {
        description:
          'The channel mode: <code>UNRESTRICTED</code> or <code>RESTRICTED</code>. Administrators, moderators, and channel members can add themselves and other members to unrestricted channels. Only administrators and moderators can add members to restricted channels.',
        default: undefined,
      }),
    ),
    Privacy: t.Optional(
      t.UnionEnum(['PUBLIC', 'PRIVATE'], {
        description:
          "The channel's privacy level: <code>PUBLIC</code> or <code>PRIVATE</code>. Private channels aren't discoverable by users outside the channel. Public channels are discoverable by anyone in the <code>AppInstance</code>.",
        default: undefined,
      }),
    ),
    Metadata: t.Optional(
      t.String({
        pattern: '.*',
        minLength: 0,
        maxLength: 1024,
        description: 'The metadata of the creation request. Limited to 1KB and UTF-8.',
      }),
    ),
    ClientRequestToken: t.String({
      pattern: '[-_a-zA-Z0-9]*',
      minLength: 2,
      maxLength: 64,
      description: 'The client token for the request. An <code>Idempotency</code> token.',
    }),
    Tags: t.Optional(
      t.Array(TagSchema, {
        minItems: 1,
        maxItems: 50,
        description: 'The tags for the creation request.',
      }),
    ),
  }),
  ListChannelBansParams: t.Object({
    channelArn: t.String({
      pattern:
        'arn:[a-z0-9-\\.]{1,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[^/].{0,1023}',
      minLength: 5,
      maxLength: 1600,
    }),
  }),
  ListChannelBansQuery: t.Object({
    'max-results': t.Optional(t.Integer({ minimum: 1, maximum: 50 })),
    'next-token': t.Optional(t.String({ pattern: '.*', minLength: 0, maxLength: 2048 })),
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListChannelBansHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-chime-bearer': t.Optional(
      t.String({
        pattern:
          'arn:[a-z0-9-\\.]{1,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[^/].{0,1023}',
        minLength: 5,
        maxLength: 1600,
      }),
    ),
  }),
  CreateChannelBanParams: t.Object({
    channelArn: t.String({
      pattern:
        'arn:[a-z0-9-\\.]{1,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[^/].{0,1023}',
      minLength: 5,
      maxLength: 1600,
    }),
  }),
  CreateChannelBanHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-chime-bearer': t.Optional(
      t.String({
        pattern:
          'arn:[a-z0-9-\\.]{1,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[^/].{0,1023}',
        minLength: 5,
        maxLength: 1600,
      }),
    ),
  }),
  CreateChannelBanBody: t.Object({
    MemberArn: t.String({
      pattern:
        'arn:[a-z0-9-\\.]{1,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[^/].{0,1023}',
      minLength: 5,
      maxLength: 1600,
      description: 'The ARN of the member being banned.',
    }),
  }),
  ListChannelMembershipsParams: t.Object({
    channelArn: t.String({
      pattern:
        'arn:[a-z0-9-\\.]{1,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[^/].{0,1023}',
      minLength: 5,
      maxLength: 1600,
    }),
  }),
  ListChannelMembershipsQuery: t.Object({
    type: t.Optional(t.UnionEnum(['DEFAULT', 'HIDDEN'], { default: undefined })),
    'max-results': t.Optional(t.Integer({ minimum: 1, maximum: 50 })),
    'next-token': t.Optional(t.String({ pattern: '.*', minLength: 0, maxLength: 2048 })),
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListChannelMembershipsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-chime-bearer': t.Optional(
      t.String({
        pattern:
          'arn:[a-z0-9-\\.]{1,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[^/].{0,1023}',
        minLength: 5,
        maxLength: 1600,
      }),
    ),
  }),
  CreateChannelMembershipParams: t.Object({
    channelArn: t.String({
      pattern:
        'arn:[a-z0-9-\\.]{1,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[^/].{0,1023}',
      minLength: 5,
      maxLength: 1600,
    }),
  }),
  CreateChannelMembershipHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-chime-bearer': t.Optional(
      t.String({
        pattern:
          'arn:[a-z0-9-\\.]{1,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[^/].{0,1023}',
        minLength: 5,
        maxLength: 1600,
      }),
    ),
  }),
  CreateChannelMembershipBody: t.Object({
    MemberArn: t.String({
      pattern:
        'arn:[a-z0-9-\\.]{1,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[^/].{0,1023}',
      minLength: 5,
      maxLength: 1600,
      description: 'The ARN of the member you want to add to the channel.',
    }),
    Type: t.UnionEnum(['DEFAULT', 'HIDDEN'], {
      description:
        'The membership type of a user, <code>DEFAULT</code> or <code>HIDDEN</code>. Default members are always returned as part of <code>ListChannelMemberships</code>. Hidden members are only returned if the type filter in <code>ListChannelMemberships</code> equals <code>HIDDEN</code>. Otherwise hidden members are not returned. This is only supported by moderators.',
      default: undefined,
    }),
  }),
  ListChannelModeratorsParams: t.Object({
    channelArn: t.String({
      pattern:
        'arn:[a-z0-9-\\.]{1,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[^/].{0,1023}',
      minLength: 5,
      maxLength: 1600,
    }),
  }),
  ListChannelModeratorsQuery: t.Object({
    'max-results': t.Optional(t.Integer({ minimum: 1, maximum: 50 })),
    'next-token': t.Optional(t.String({ pattern: '.*', minLength: 0, maxLength: 2048 })),
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListChannelModeratorsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-chime-bearer': t.Optional(
      t.String({
        pattern:
          'arn:[a-z0-9-\\.]{1,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[^/].{0,1023}',
        minLength: 5,
        maxLength: 1600,
      }),
    ),
  }),
  CreateChannelModeratorParams: t.Object({
    channelArn: t.String({
      pattern:
        'arn:[a-z0-9-\\.]{1,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[^/].{0,1023}',
      minLength: 5,
      maxLength: 1600,
    }),
  }),
  CreateChannelModeratorHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-chime-bearer': t.Optional(
      t.String({
        pattern:
          'arn:[a-z0-9-\\.]{1,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[^/].{0,1023}',
        minLength: 5,
        maxLength: 1600,
      }),
    ),
  }),
  CreateChannelModeratorBody: t.Object({
    ChannelModeratorArn: t.String({
      pattern:
        'arn:[a-z0-9-\\.]{1,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[^/].{0,1023}',
      minLength: 5,
      maxLength: 1600,
      description: 'The ARN of the moderator.',
    }),
  }),
  DescribeChannelParams: t.Object({
    channelArn: t.String({
      pattern:
        'arn:[a-z0-9-\\.]{1,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[^/].{0,1023}',
      minLength: 5,
      maxLength: 1600,
    }),
  }),
  DescribeChannelHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-chime-bearer': t.Optional(
      t.String({
        pattern:
          'arn:[a-z0-9-\\.]{1,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[^/].{0,1023}',
        minLength: 5,
        maxLength: 1600,
      }),
    ),
  }),
  UpdateChannelParams: t.Object({
    channelArn: t.String({
      pattern:
        'arn:[a-z0-9-\\.]{1,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[^/].{0,1023}',
      minLength: 5,
      maxLength: 1600,
    }),
  }),
  UpdateChannelHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-chime-bearer': t.Optional(
      t.String({
        pattern:
          'arn:[a-z0-9-\\.]{1,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[^/].{0,1023}',
        minLength: 5,
        maxLength: 1600,
      }),
    ),
  }),
  UpdateChannelBody: t.Object({
    Name: t.String({
      pattern:
        '[\\u0009\\u000A\\u000D\\u0020-\\u007E\\u0085\\u00A0-\\uD7FF\\uE000-\\uFFFD\\u10000-\\u10FFFF]*',
      minLength: 1,
      maxLength: 256,
      description: 'The name of the channel.',
    }),
    Mode: t.UnionEnum(['UNRESTRICTED', 'RESTRICTED'], {
      description: 'The mode of the update request.',
      default: undefined,
    }),
    Metadata: t.Optional(
      t.String({
        pattern: '.*',
        minLength: 0,
        maxLength: 1024,
        description: 'The metadata for the update request.',
      }),
    ),
  }),
  DeleteChannelParams: t.Object({
    channelArn: t.String({
      pattern:
        'arn:[a-z0-9-\\.]{1,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[^/].{0,1023}',
      minLength: 5,
      maxLength: 1600,
    }),
  }),
  DeleteChannelHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-chime-bearer': t.Optional(
      t.String({
        pattern:
          'arn:[a-z0-9-\\.]{1,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[^/].{0,1023}',
        minLength: 5,
        maxLength: 1600,
      }),
    ),
  }),
  DescribeChannelBanParams: t.Object({
    channelArn: t.String({
      pattern:
        'arn:[a-z0-9-\\.]{1,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[^/].{0,1023}',
      minLength: 5,
      maxLength: 1600,
    }),
    memberArn: t.String({
      pattern:
        'arn:[a-z0-9-\\.]{1,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[^/].{0,1023}',
      minLength: 5,
      maxLength: 1600,
    }),
  }),
  DescribeChannelBanHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-chime-bearer': t.Optional(
      t.String({
        pattern:
          'arn:[a-z0-9-\\.]{1,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[^/].{0,1023}',
        minLength: 5,
        maxLength: 1600,
      }),
    ),
  }),
  DeleteChannelBanParams: t.Object({
    channelArn: t.String({
      pattern:
        'arn:[a-z0-9-\\.]{1,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[^/].{0,1023}',
      minLength: 5,
      maxLength: 1600,
    }),
    memberArn: t.String({
      pattern:
        'arn:[a-z0-9-\\.]{1,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[^/].{0,1023}',
      minLength: 5,
      maxLength: 1600,
    }),
  }),
  DeleteChannelBanHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-chime-bearer': t.Optional(
      t.String({
        pattern:
          'arn:[a-z0-9-\\.]{1,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[^/].{0,1023}',
        minLength: 5,
        maxLength: 1600,
      }),
    ),
  }),
  DescribeChannelMembershipParams: t.Object({
    channelArn: t.String({
      pattern:
        'arn:[a-z0-9-\\.]{1,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[^/].{0,1023}',
      minLength: 5,
      maxLength: 1600,
    }),
    memberArn: t.String({
      pattern:
        'arn:[a-z0-9-\\.]{1,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[^/].{0,1023}',
      minLength: 5,
      maxLength: 1600,
    }),
  }),
  DescribeChannelMembershipHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-chime-bearer': t.Optional(
      t.String({
        pattern:
          'arn:[a-z0-9-\\.]{1,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[^/].{0,1023}',
        minLength: 5,
        maxLength: 1600,
      }),
    ),
  }),
  DeleteChannelMembershipParams: t.Object({
    channelArn: t.String({
      pattern:
        'arn:[a-z0-9-\\.]{1,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[^/].{0,1023}',
      minLength: 5,
      maxLength: 1600,
    }),
    memberArn: t.String({
      pattern:
        'arn:[a-z0-9-\\.]{1,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[^/].{0,1023}',
      minLength: 5,
      maxLength: 1600,
    }),
  }),
  DeleteChannelMembershipHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-chime-bearer': t.Optional(
      t.String({
        pattern:
          'arn:[a-z0-9-\\.]{1,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[^/].{0,1023}',
        minLength: 5,
        maxLength: 1600,
      }),
    ),
  }),
  GetChannelMessageParams: t.Object({
    channelArn: t.String({
      pattern:
        'arn:[a-z0-9-\\.]{1,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[^/].{0,1023}',
      minLength: 5,
      maxLength: 1600,
    }),
    messageId: t.String({ pattern: '[-_a-zA-Z0-9]*', minLength: 1, maxLength: 128 }),
  }),
  GetChannelMessageHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-chime-bearer': t.Optional(
      t.String({
        pattern:
          'arn:[a-z0-9-\\.]{1,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[^/].{0,1023}',
        minLength: 5,
        maxLength: 1600,
      }),
    ),
  }),
  UpdateChannelMessageParams: t.Object({
    channelArn: t.String({
      pattern:
        'arn:[a-z0-9-\\.]{1,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[^/].{0,1023}',
      minLength: 5,
      maxLength: 1600,
    }),
    messageId: t.String({ pattern: '[-_a-zA-Z0-9]*', minLength: 1, maxLength: 128 }),
  }),
  UpdateChannelMessageHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-chime-bearer': t.Optional(
      t.String({
        pattern:
          'arn:[a-z0-9-\\.]{1,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[^/].{0,1023}',
        minLength: 5,
        maxLength: 1600,
      }),
    ),
  }),
  UpdateChannelMessageBody: t.Object({
    Content: t.Optional(
      t.String({
        pattern: '[\\s\\S]*',
        minLength: 0,
        maxLength: 4096,
        description: 'The content of the message being updated.',
      }),
    ),
    Metadata: t.Optional(
      t.String({
        pattern: '.*',
        minLength: 0,
        maxLength: 1024,
        description: 'The metadata of the message being updated.',
      }),
    ),
  }),
  DeleteChannelMessageParams: t.Object({
    channelArn: t.String({
      pattern:
        'arn:[a-z0-9-\\.]{1,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[^/].{0,1023}',
      minLength: 5,
      maxLength: 1600,
    }),
    messageId: t.String({ pattern: '[-_a-zA-Z0-9]*', minLength: 1, maxLength: 128 }),
  }),
  DeleteChannelMessageHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-chime-bearer': t.Optional(
      t.String({
        pattern:
          'arn:[a-z0-9-\\.]{1,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[^/].{0,1023}',
        minLength: 5,
        maxLength: 1600,
      }),
    ),
  }),
  DescribeChannelModeratorParams: t.Object({
    channelArn: t.String({
      pattern:
        'arn:[a-z0-9-\\.]{1,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[^/].{0,1023}',
      minLength: 5,
      maxLength: 1600,
    }),
    channelModeratorArn: t.String({
      pattern:
        'arn:[a-z0-9-\\.]{1,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[^/].{0,1023}',
      minLength: 5,
      maxLength: 1600,
    }),
  }),
  DescribeChannelModeratorHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-chime-bearer': t.Optional(
      t.String({
        pattern:
          'arn:[a-z0-9-\\.]{1,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[^/].{0,1023}',
        minLength: 5,
        maxLength: 1600,
      }),
    ),
  }),
  DeleteChannelModeratorParams: t.Object({
    channelArn: t.String({
      pattern:
        'arn:[a-z0-9-\\.]{1,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[^/].{0,1023}',
      minLength: 5,
      maxLength: 1600,
    }),
    channelModeratorArn: t.String({
      pattern:
        'arn:[a-z0-9-\\.]{1,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[^/].{0,1023}',
      minLength: 5,
      maxLength: 1600,
    }),
  }),
  DeleteChannelModeratorHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-chime-bearer': t.Optional(
      t.String({
        pattern:
          'arn:[a-z0-9-\\.]{1,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[^/].{0,1023}',
        minLength: 5,
        maxLength: 1600,
      }),
    ),
  }),
  ListChannelMessagesParams: t.Object({
    channelArn: t.String({
      pattern:
        'arn:[a-z0-9-\\.]{1,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[^/].{0,1023}',
      minLength: 5,
      maxLength: 1600,
    }),
  }),
  ListChannelMessagesQuery: t.Object({
    'sort-order': t.Optional(t.UnionEnum(['ASCENDING', 'DESCENDING'], { default: undefined })),
    'not-before': t.Optional(t.Date()),
    'not-after': t.Optional(t.Date()),
    'max-results': t.Optional(t.Integer({ minimum: 1, maximum: 50 })),
    'next-token': t.Optional(t.String({ pattern: '.*', minLength: 0, maxLength: 2048 })),
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListChannelMessagesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-chime-bearer': t.Optional(
      t.String({
        pattern:
          'arn:[a-z0-9-\\.]{1,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[^/].{0,1023}',
        minLength: 5,
        maxLength: 1600,
      }),
    ),
  }),
  SendChannelMessageParams: t.Object({
    channelArn: t.String({
      pattern:
        'arn:[a-z0-9-\\.]{1,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[^/].{0,1023}',
      minLength: 5,
      maxLength: 1600,
    }),
  }),
  SendChannelMessageHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-chime-bearer': t.Optional(
      t.String({
        pattern:
          'arn:[a-z0-9-\\.]{1,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[^/].{0,1023}',
        minLength: 5,
        maxLength: 1600,
      }),
    ),
  }),
  SendChannelMessageBody: t.Object({
    Content: t.String({
      pattern: '[\\s\\S]*',
      minLength: 1,
      description: 'The content of the message.',
    }),
    Type: t.UnionEnum(['STANDARD', 'CONTROL'], {
      description: 'The type of message, <code>STANDARD</code> or <code>CONTROL</code>.',
      default: undefined,
    }),
    Persistence: t.UnionEnum(['PERSISTENT', 'NON_PERSISTENT'], {
      description:
        'Boolean that controls whether the message is persisted on the back end. Required.',
      default: undefined,
    }),
    Metadata: t.Optional(
      t.String({
        pattern: '.*',
        minLength: 0,
        maxLength: 1024,
        description: 'The optional metadata for each message.',
      }),
    ),
    ClientRequestToken: t.String({
      pattern: '[-_a-zA-Z0-9]*',
      minLength: 2,
      maxLength: 64,
      description: 'The <code>Idempotency</code> token for each client request.',
    }),
  }),
  UpdateChannelReadMarkerParams: t.Object({
    channelArn: t.String({
      pattern:
        'arn:[a-z0-9-\\.]{1,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[^/].{0,1023}',
      minLength: 5,
      maxLength: 1600,
    }),
  }),
  UpdateChannelReadMarkerHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-chime-bearer': t.Optional(
      t.String({
        pattern:
          'arn:[a-z0-9-\\.]{1,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[a-z0-9-\\.]{0,63}:[^/].{0,1023}',
        minLength: 5,
        maxLength: 1600,
      }),
    ),
  }),
} as const

export type ChannelsModel = {
  [k in keyof typeof ChannelsModel]: UnwrapSchema<(typeof ChannelsModel)[k]>
}
