import { t, type UnwrapSchema } from 'elysia'
import { TagSchema } from '../../components/schemas'

export const CoreNetworksModel = {
  ListCoreNetworksQuery: t.Object({
    maxResults: t.Optional(t.Integer({ minimum: 1, maximum: 500 })),
    nextToken: t.Optional(t.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 2048 })),
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListCoreNetworksHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateCoreNetworkHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateCoreNetworkBody: t.Object({
    GlobalNetworkId: t.String({
      pattern: '[\\s\\S]*',
      minLength: 0,
      maxLength: 50,
      description: 'The ID of the global network that a core network will be a part of. ',
    }),
    Description: t.Optional(
      t.String({
        pattern: '[\\s\\S]*',
        minLength: 0,
        maxLength: 256,
        description: 'The description of a core network.',
      }),
    ),
    Tags: t.Optional(
      t.Array(TagSchema, { description: 'Key-value tags associated with a core network request.' }),
    ),
    PolicyDocument: t.Optional(
      t.String({
        pattern: '[\\s\\S]*',
        minLength: 0,
        maxLength: 10000000,
        description: 'The policy document for creating a core network.',
      }),
    ),
    ClientToken: t.Optional(
      t.String({
        pattern: '[\\s\\S]*',
        minLength: 0,
        maxLength: 256,
        description: 'The client token associated with a core network request.',
      }),
    ),
  }),
  GetCoreNetworkParams: t.Object({
    coreNetworkId: t.String({
      pattern: '^core-network-([0-9a-f]{8,17})$',
      minLength: 0,
      maxLength: 50,
    }),
  }),
  GetCoreNetworkHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DeleteCoreNetworkParams: t.Object({
    coreNetworkId: t.String({
      pattern: '^core-network-([0-9a-f]{8,17})$',
      minLength: 0,
      maxLength: 50,
    }),
  }),
  DeleteCoreNetworkHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateCoreNetworkParams: t.Object({
    coreNetworkId: t.String({
      pattern: '^core-network-([0-9a-f]{8,17})$',
      minLength: 0,
      maxLength: 50,
    }),
  }),
  UpdateCoreNetworkHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateCoreNetworkBody: t.Object({
    Description: t.Optional(
      t.String({
        pattern: '[\\s\\S]*',
        minLength: 0,
        maxLength: 256,
        description: 'The description of the update.',
      }),
    ),
  }),
  DeleteCoreNetworkPolicyVersionParams: t.Object({
    coreNetworkId: t.String({
      pattern: '^core-network-([0-9a-f]{8,17})$',
      minLength: 0,
      maxLength: 50,
    }),
    policyVersionId: t.Integer({ maximum: 9007199254740991 }),
  }),
  DeleteCoreNetworkPolicyVersionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ExecuteCoreNetworkChangeSetParams: t.Object({
    coreNetworkId: t.String({
      pattern: '^core-network-([0-9a-f]{8,17})$',
      minLength: 0,
      maxLength: 50,
    }),
    policyVersionId: t.Integer({ maximum: 9007199254740991 }),
  }),
  ExecuteCoreNetworkChangeSetHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  GetCoreNetworkChangeEventsParams: t.Object({
    coreNetworkId: t.String({
      pattern: '^core-network-([0-9a-f]{8,17})$',
      minLength: 0,
      maxLength: 50,
    }),
    policyVersionId: t.Integer({ maximum: 9007199254740991 }),
  }),
  GetCoreNetworkChangeEventsQuery: t.Object({
    maxResults: t.Optional(t.Integer({ minimum: 1, maximum: 500 })),
    nextToken: t.Optional(t.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 2048 })),
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  GetCoreNetworkChangeEventsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  GetCoreNetworkChangeSetParams: t.Object({
    coreNetworkId: t.String({
      pattern: '^core-network-([0-9a-f]{8,17})$',
      minLength: 0,
      maxLength: 50,
    }),
    policyVersionId: t.Integer({ maximum: 9007199254740991 }),
  }),
  GetCoreNetworkChangeSetQuery: t.Object({
    maxResults: t.Optional(t.Integer({ minimum: 1, maximum: 500 })),
    nextToken: t.Optional(t.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 2048 })),
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  GetCoreNetworkChangeSetHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  GetCoreNetworkPolicyParams: t.Object({
    coreNetworkId: t.String({
      pattern: '^core-network-([0-9a-f]{8,17})$',
      minLength: 0,
      maxLength: 50,
    }),
  }),
  GetCoreNetworkPolicyQuery: t.Object({
    policyVersionId: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    alias: t.Optional(t.UnionEnum(['LIVE', 'LATEST'], { default: undefined })),
  }),
  GetCoreNetworkPolicyHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  PutCoreNetworkPolicyParams: t.Object({
    coreNetworkId: t.String({
      pattern: '^core-network-([0-9a-f]{8,17})$',
      minLength: 0,
      maxLength: 50,
    }),
  }),
  PutCoreNetworkPolicyHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  PutCoreNetworkPolicyBody: t.Object({
    PolicyDocument: t.String({
      pattern: '[\\s\\S]*',
      minLength: 0,
      maxLength: 10000000,
      description: 'The policy document.',
    }),
    Description: t.Optional(
      t.String({
        pattern: '[\\s\\S]*',
        minLength: 0,
        maxLength: 256,
        description: 'a core network policy description.',
      }),
    ),
    LatestVersionId: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'The ID of a core network policy. ' }),
    ),
    ClientToken: t.Optional(
      t.String({
        pattern: '[\\s\\S]*',
        minLength: 0,
        maxLength: 256,
        description: 'The client token associated with the request.',
      }),
    ),
  }),
  ListCoreNetworkPolicyVersionsParams: t.Object({
    coreNetworkId: t.String({
      pattern: '^core-network-([0-9a-f]{8,17})$',
      minLength: 0,
      maxLength: 50,
    }),
  }),
  ListCoreNetworkPolicyVersionsQuery: t.Object({
    maxResults: t.Optional(t.Integer({ minimum: 1, maximum: 500 })),
    nextToken: t.Optional(t.String({ pattern: '[\\s\\S]*', minLength: 0, maxLength: 2048 })),
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListCoreNetworkPolicyVersionsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  RestoreCoreNetworkPolicyVersionParams: t.Object({
    coreNetworkId: t.String({
      pattern: '^core-network-([0-9a-f]{8,17})$',
      minLength: 0,
      maxLength: 50,
    }),
    policyVersionId: t.Integer({ maximum: 9007199254740991 }),
  }),
  RestoreCoreNetworkPolicyVersionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type CoreNetworksModel = {
  [k in keyof typeof CoreNetworksModel]: UnwrapSchema<(typeof CoreNetworksModel)[k]>
}
