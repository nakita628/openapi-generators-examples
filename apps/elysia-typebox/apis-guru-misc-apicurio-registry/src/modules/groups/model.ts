import { t, type UnwrapSchema } from 'elysia'
import { ArtifactReferenceSchema, RuleTypeSchema } from '../../components/schemas'

export const GroupsModel = {
  listGroupsQuery: t.Object({
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    order: t.Optional(t.UnionEnum(['asc', 'desc'], { description: '', default: undefined })),
    orderby: t.Optional(
      t.UnionEnum(['name', 'createdOn'], { description: '', default: undefined }),
    ),
  }),
  getGroupByIdParams: t.Object({
    groupId: t.String({ example: '"my-group"', description: 'An ID of a single artifact group.' }),
  }),
  deleteGroupByIdParams: t.Object({
    groupId: t.String({ example: '"my-group"', description: 'An ID of a single artifact group.' }),
  }),
  listArtifactsInGroupParams: t.Object({
    groupId: t.String({ example: '"my-group"', description: 'An ID of a single artifact group.' }),
  }),
  listArtifactsInGroupQuery: t.Object({
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    order: t.Optional(t.UnionEnum(['asc', 'desc'], { description: '', default: undefined })),
    orderby: t.Optional(
      t.UnionEnum(['name', 'createdOn'], { description: '', default: undefined }),
    ),
  }),
  createArtifactParams: t.Object({
    groupId: t.String({ example: '"my-group"', description: 'An ID of a single artifact group.' }),
  }),
  createArtifactQuery: t.Object({
    ifExists: t.Optional(
      t.UnionEnum(['FAIL', 'UPDATE', 'RETURN', 'RETURN_OR_UPDATE'], {
        description: '',
        default: undefined,
      }),
    ),
    canonical: t.Optional(t.Boolean()),
  }),
  createArtifactHeaders: t.Object({
    'x-registry-artifacttype': t.Optional(t.String({ example: 'AVRO', description: '' })),
    'x-registry-artifactid': t.Optional(t.String()),
    'x-registry-version': t.Optional(
      t.String({
        example: '"3.1.6"',
        description:
          'A single version of an artifact.  Can be provided by the client when creating a new version,\nor it can be server-generated.  The value can be any string unique to the artifact, but it is\nrecommended to use a simple integer or a semver value.',
      }),
    ),
    'x-registry-description': t.Optional(
      t.String({ example: '"Artifact description"', description: 'Description of the artifact.' }),
    ),
    'x-registry-description-encoded': t.Optional(
      t.String({
        example: '"QXJ0aWZhY3QgZGVzY3JpcHRpb24K"',
        description: 'Base64 encoded description of the artifact.',
      }),
    ),
    'x-registry-name': t.Optional(
      t.String({ example: '"Artifact name"', description: 'Name of the artifact.' }),
    ),
    'x-registry-name-encoded': t.Optional(
      t.String({
        example: '"QXJ0aWZhY3QgbmFtZQo="',
        description: 'Base64 encoded name of the artifact.',
      }),
    ),
    'x-registry-content-hash': t.Optional(t.String()),
    'x-registry-hash-algorithm': t.Optional(t.UnionEnum(['SHA256', 'MD5'], { default: undefined })),
  }),
  deleteArtifactsInGroupParams: t.Object({
    groupId: t.String({ example: '"my-group"', description: 'An ID of a single artifact group.' }),
  }),
  getLatestArtifactParams: t.Object({
    groupId: t.String({ example: '"my-group"', description: 'An ID of a single artifact group.' }),
    artifactId: t.String({
      example: '"example-artifact"',
      description: 'The ID of a single artifact.',
    }),
  }),
  getLatestArtifactQuery: t.Object({ dereference: t.Optional(t.Boolean()) }),
  updateArtifactParams: t.Object({
    groupId: t.String({ example: '"my-group"', description: 'An ID of a single artifact group.' }),
    artifactId: t.String({
      example: '"example-artifact"',
      description: 'The ID of a single artifact.',
    }),
  }),
  updateArtifactHeaders: t.Object({
    'x-registry-version': t.Optional(
      t.String({
        example: '"3.1.6"',
        description:
          'A single version of an artifact.  Can be provided by the client when creating a new version,\nor it can be server-generated.  The value can be any string unique to the artifact, but it is\nrecommended to use a simple integer or a semver value.',
      }),
    ),
    'x-registry-name': t.Optional(
      t.String({ example: '"Artifact name"', description: 'Name of the artifact.' }),
    ),
    'x-registry-name-encoded': t.Optional(
      t.String({
        example: '"QXJ0aWZhY3QgbmFtZQo="',
        description: 'Base64 encoded name of the artifact.',
      }),
    ),
    'x-registry-description': t.Optional(
      t.String({ example: '"Artifact description"', description: 'Description of the artifact.' }),
    ),
    'x-registry-description-encoded': t.Optional(
      t.String({
        example: '"QXJ0aWZhY3QgZGVzY3JpcHRpb24K"',
        description: 'Base64 encoded description of the artifact.',
      }),
    ),
  }),
  deleteArtifactParams: t.Object({
    groupId: t.String({ example: '"my-group"', description: 'An ID of a single artifact group.' }),
    artifactId: t.String({
      example: '"example-artifact"',
      description: 'The ID of a single artifact.',
    }),
  }),
  getArtifactMetaDataParams: t.Object({
    groupId: t.String({ example: '"my-group"', description: 'An ID of a single artifact group.' }),
    artifactId: t.String({
      example: '"example-artifact"',
      description: 'The ID of a single artifact.',
    }),
  }),
  updateArtifactMetaDataParams: t.Object({
    groupId: t.String({ example: '"my-group"', description: 'An ID of a single artifact group.' }),
    artifactId: t.String({
      example: '"example-artifact"',
      description: 'The ID of a single artifact.',
    }),
  }),
  getArtifactVersionMetaDataByContentParams: t.Object({
    groupId: t.String({ example: '"my-group"', description: 'An ID of a single artifact group.' }),
    artifactId: t.String({
      example: '"example-artifact"',
      description: 'The ID of a single artifact.',
    }),
  }),
  getArtifactVersionMetaDataByContentQuery: t.Object({ canonical: t.Optional(t.Boolean()) }),
  getArtifactOwnerParams: t.Object({
    groupId: t.String({ example: '"my-group"', description: 'An ID of a single artifact group.' }),
    artifactId: t.String({
      example: '"example-artifact"',
      description: 'The ID of a single artifact.',
    }),
  }),
  updateArtifactOwnerParams: t.Object({
    groupId: t.String({ example: '"my-group"', description: 'An ID of a single artifact group.' }),
    artifactId: t.String({
      example: '"example-artifact"',
      description: 'The ID of a single artifact.',
    }),
  }),
  listArtifactRulesParams: t.Object({
    groupId: t.String({ example: '"my-group"', description: 'An ID of a single artifact group.' }),
    artifactId: t.String({
      example: '"example-artifact"',
      description: 'The ID of a single artifact.',
    }),
  }),
  listArtifactRulesResponse200: t.Array(RuleTypeSchema),
  createArtifactRuleParams: t.Object({
    groupId: t.String({ example: '"my-group"', description: 'An ID of a single artifact group.' }),
    artifactId: t.String({
      example: '"example-artifact"',
      description: 'The ID of a single artifact.',
    }),
  }),
  deleteArtifactRulesParams: t.Object({
    groupId: t.String({ example: '"my-group"', description: 'An ID of a single artifact group.' }),
    artifactId: t.String({
      example: '"example-artifact"',
      description: 'The ID of a single artifact.',
    }),
  }),
  getArtifactRuleConfigParams: t.Object({
    groupId: t.String({ example: '"my-group"', description: 'An ID of a single artifact group.' }),
    artifactId: t.String({
      example: '"example-artifact"',
      description: 'The ID of a single artifact.',
    }),
    rule: t.UnionEnum(['VALIDITY', 'COMPATIBILITY'], { default: undefined }),
  }),
  updateArtifactRuleConfigParams: t.Object({
    groupId: t.String({ example: '"my-group"', description: 'An ID of a single artifact group.' }),
    artifactId: t.String({
      example: '"example-artifact"',
      description: 'The ID of a single artifact.',
    }),
    rule: t.UnionEnum(['VALIDITY', 'COMPATIBILITY'], { default: undefined }),
  }),
  deleteArtifactRuleParams: t.Object({
    groupId: t.String({ example: '"my-group"', description: 'An ID of a single artifact group.' }),
    artifactId: t.String({
      example: '"example-artifact"',
      description: 'The ID of a single artifact.',
    }),
    rule: t.UnionEnum(['VALIDITY', 'COMPATIBILITY'], { default: undefined }),
  }),
  updateArtifactStateParams: t.Object({
    groupId: t.String({ example: '"my-group"', description: 'An ID of a single artifact group.' }),
    artifactId: t.String({
      example: '"example-artifact"',
      description: 'The ID of a single artifact.',
    }),
  }),
  testUpdateArtifactParams: t.Object({
    groupId: t.String({ example: '"my-group"', description: 'An ID of a single artifact group.' }),
    artifactId: t.String({
      example: '"example-artifact"',
      description: 'The ID of a single artifact.',
    }),
  }),
  listArtifactVersionsParams: t.Object({
    groupId: t.String({ example: '"my-group"', description: 'An ID of a single artifact group.' }),
    artifactId: t.String({
      example: '"example-artifact"',
      description: 'The ID of a single artifact.',
    }),
  }),
  listArtifactVersionsQuery: t.Object({
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  createArtifactVersionParams: t.Object({
    groupId: t.String({ example: '"my-group"', description: 'An ID of a single artifact group.' }),
    artifactId: t.String({
      example: '"example-artifact"',
      description: 'The ID of a single artifact.',
    }),
  }),
  createArtifactVersionHeaders: t.Object({
    'x-registry-version': t.Optional(
      t.String({
        example: '"3.1.6"',
        description:
          'A single version of an artifact.  Can be provided by the client when creating a new version,\nor it can be server-generated.  The value can be any string unique to the artifact, but it is\nrecommended to use a simple integer or a semver value.',
      }),
    ),
    'x-registry-name': t.Optional(
      t.String({ example: '"Artifact name"', description: 'Name of the artifact.' }),
    ),
    'x-registry-description': t.Optional(
      t.String({ example: '"Artifact description"', description: 'Description of the artifact.' }),
    ),
    'x-registry-description-encoded': t.Optional(
      t.String({
        example: '"QXJ0aWZhY3QgZGVzY3JpcHRpb24K"',
        description: 'Base64 encoded description of the artifact.',
      }),
    ),
    'x-registry-name-encoded': t.Optional(
      t.String({
        example: '"QXJ0aWZhY3QgbmFtZQo="',
        description: 'Base64 encoded name of the artifact.',
      }),
    ),
  }),
  getArtifactVersionParams: t.Object({
    groupId: t.String({ example: '"my-group"', description: 'An ID of a single artifact group.' }),
    artifactId: t.String({
      example: '"example-artifact"',
      description: 'The ID of a single artifact.',
    }),
    version: t.String({
      example: '"3.1.6"',
      description:
        'A single version of an artifact.  Can be provided by the client when creating a new version,\nor it can be server-generated.  The value can be any string unique to the artifact, but it is\nrecommended to use a simple integer or a semver value.',
    }),
  }),
  getArtifactVersionQuery: t.Object({ dereference: t.Optional(t.Boolean()) }),
  getArtifactVersionMetaDataParams: t.Object({
    groupId: t.String({ example: '"my-group"', description: 'An ID of a single artifact group.' }),
    artifactId: t.String({
      example: '"example-artifact"',
      description: 'The ID of a single artifact.',
    }),
    version: t.String({
      example: '"3.1.6"',
      description:
        'A single version of an artifact.  Can be provided by the client when creating a new version,\nor it can be server-generated.  The value can be any string unique to the artifact, but it is\nrecommended to use a simple integer or a semver value.',
    }),
  }),
  updateArtifactVersionMetaDataParams: t.Object({
    groupId: t.String({ example: '"my-group"', description: 'An ID of a single artifact group.' }),
    artifactId: t.String({
      example: '"example-artifact"',
      description: 'The ID of a single artifact.',
    }),
    version: t.String({
      example: '"3.1.6"',
      description:
        'A single version of an artifact.  Can be provided by the client when creating a new version,\nor it can be server-generated.  The value can be any string unique to the artifact, but it is\nrecommended to use a simple integer or a semver value.',
    }),
  }),
  deleteArtifactVersionMetaDataParams: t.Object({
    groupId: t.String({ example: '"my-group"', description: 'An ID of a single artifact group.' }),
    artifactId: t.String({
      example: '"example-artifact"',
      description: 'The ID of a single artifact.',
    }),
    version: t.String({
      example: '"3.1.6"',
      description:
        'A single version of an artifact.  Can be provided by the client when creating a new version,\nor it can be server-generated.  The value can be any string unique to the artifact, but it is\nrecommended to use a simple integer or a semver value.',
    }),
  }),
  getArtifactVersionReferencesParams: t.Object({
    groupId: t.String({ example: '"my-group"', description: 'An ID of a single artifact group.' }),
    artifactId: t.String({
      example: '"example-artifact"',
      description: 'The ID of a single artifact.',
    }),
    version: t.String({
      example: '"3.1.6"',
      description:
        'A single version of an artifact.  Can be provided by the client when creating a new version,\nor it can be server-generated.  The value can be any string unique to the artifact, but it is\nrecommended to use a simple integer or a semver value.',
    }),
  }),
  getArtifactVersionReferencesResponse200: t.Array(ArtifactReferenceSchema),
  updateArtifactVersionStateParams: t.Object({
    groupId: t.String({ example: '"my-group"', description: 'An ID of a single artifact group.' }),
    artifactId: t.String({
      example: '"example-artifact"',
      description: 'The ID of a single artifact.',
    }),
    version: t.String({
      example: '"3.1.6"',
      description:
        'A single version of an artifact.  Can be provided by the client when creating a new version,\nor it can be server-generated.  The value can be any string unique to the artifact, but it is\nrecommended to use a simple integer or a semver value.',
    }),
  }),
} as const

export type GroupsModel = { [k in keyof typeof GroupsModel]: UnwrapSchema<(typeof GroupsModel)[k]> }
