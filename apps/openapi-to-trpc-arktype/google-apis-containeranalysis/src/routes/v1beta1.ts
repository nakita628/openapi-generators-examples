import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AuthoritySchema,
  BasisSchema,
  BatchCreateNotesResponseSchema,
  BatchCreateOccurrencesResponseSchema,
  BuildSchema,
  DeployableSchema,
  DetailsSchema,
  DiscoverySchema,
  DocumentNoteSchema,
  DocumentOccurrenceSchema,
  EmptySchema,
  EnvelopeSchema,
  FileNoteSchema,
  FileOccurrenceSchema,
  GetPolicyOptionsSchema,
  GrafeasV1beta1BuildDetailsSchema,
  GrafeasV1beta1DeploymentDetailsSchema,
  GrafeasV1beta1DiscoveryDetailsSchema,
  GrafeasV1beta1ImageDetailsSchema,
  GrafeasV1beta1IntotoDetailsSchema,
  GrafeasV1beta1PackageDetailsSchema,
  GrafeasV1beta1VulnerabilityDetailsSchema,
  InTotoSchema,
  ListNoteOccurrencesResponseSchema,
  ListNotesResponseSchema,
  ListOccurrencesResponseSchema,
  NoteSchema,
  OccurrenceSchema,
  PackageInfoNoteSchema,
  PackageInfoOccurrenceSchema,
  PackageSchema,
  PolicySchema,
  RelatedUrlSchema,
  RelationshipNoteSchema,
  RelationshipOccurrenceSchema,
  ResourceSchema,
  SBOMReferenceNoteSchema,
  SBOMReferenceOccurrenceSchema,
  TestIamPermissionsResponseSchema,
  VulnerabilityAssessmentNoteSchema,
  VulnerabilityOccurrencesSummarySchema,
  VulnerabilitySchema,
} from '../components'

const t = initTRPC.create()

export const v1beta1Router = t.router({
  getV1beta1Name: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
      }),
    )
    .output(OccurrenceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1beta1Name: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
      }),
    )
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1beta1Name: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
        'updateMask?': 'string',
        'attestation?': DetailsSchema.describe('Describes an attestation of an artifact.'),
        'build?': GrafeasV1beta1BuildDetailsSchema.describe('Describes a verifiable build.'),
        'createTime?': type('string').describe(
          'Output only. The time this occurrence was created.',
        ),
        'deployment?': GrafeasV1beta1DeploymentDetailsSchema.describe(
          'Describes the deployment of an artifact on a runtime.',
        ),
        'derivedImage?': GrafeasV1beta1ImageDetailsSchema.describe(
          'Describes how this resource derives from the basis in the associated note.',
        ),
        'discovered?': GrafeasV1beta1DiscoveryDetailsSchema.describe(
          'Describes when a resource was discovered.',
        ),
        'envelope?': EnvelopeSchema.describe('https://github.com/secure-systems-lab/dsse'),
        'installation?': GrafeasV1beta1PackageDetailsSchema.describe(
          'Describes the installation of a package on the linked resource.',
        ),
        'intoto?': GrafeasV1beta1IntotoDetailsSchema.describe('Describes a specific in-toto link.'),
        'kind?': type(
          "'NOTE_KIND_UNSPECIFIED' | 'VULNERABILITY' | 'BUILD' | 'IMAGE' | 'PACKAGE' | 'DEPLOYMENT' | 'DISCOVERY' | 'ATTESTATION' | 'INTOTO' | 'SBOM' | 'SPDX_PACKAGE' | 'SPDX_FILE' | 'SPDX_RELATIONSHIP' | 'VULNERABILITY_ASSESSMENT' | 'SBOM_REFERENCE'",
        ).describe(
          'Output only. This explicitly denotes which of the occurrence details are specified. This field can be used as a filter in list requests.',
        ),
        'noteName?': type('string').describe(
          'Required. Immutable. The analysis note associated with this occurrence, in the form of `projects/[PROVIDER_ID]/notes/[NOTE_ID]`. This field can be used as a filter in list requests.',
        ),
        'remediation?': type('string').describe(
          'A description of actions that can be taken to remedy the note.',
        ),
        'resource?': ResourceSchema.describe(
          'Required. Immutable. The resource for which the occurrence applies.',
        ),
        'sbom?': DocumentOccurrenceSchema.describe(
          'Describes a specific software bill of materials document.',
        ),
        'sbomReference?': SBOMReferenceOccurrenceSchema.describe(
          'Describes a specific SBOM reference occurrences.',
        ),
        'spdxFile?': FileOccurrenceSchema.describe('Describes a specific SPDX File.'),
        'spdxPackage?': PackageInfoOccurrenceSchema.describe('Describes a specific SPDX Package.'),
        'spdxRelationship?': RelationshipOccurrenceSchema.describe(
          'Describes a specific SPDX Relationship.',
        ),
        'updateTime?': type('string').describe(
          'Output only. The time this occurrence was last updated.',
        ),
        'vulnerability?': GrafeasV1beta1VulnerabilityDetailsSchema.describe(
          'Describes a security vulnerability.',
        ),
      }),
    )
    .output(OccurrenceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1beta1NameNotes: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
      }),
    )
    .output(NoteSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1beta1NameOccurrences: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
        'filter?': 'string',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(ListNoteOccurrencesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1beta1ParentNotes: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'filter?': 'string',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(ListNotesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1beta1ParentNotes: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'noteId?': 'string',
        'attestationAuthority?': AuthoritySchema.describe('A note describing an attestation role.'),
        'baseImage?': BasisSchema.describe('A note describing a base image.'),
        'build?': BuildSchema.describe(
          'A note describing build provenance for a verifiable build.',
        ),
        'createTime?': type('string').describe(
          'Output only. The time this note was created. This field can be used as a filter in list requests.',
        ),
        'deployable?': DeployableSchema.describe(
          'A note describing something that can be deployed.',
        ),
        'discovery?': DiscoverySchema.describe(
          'A note describing the initial analysis of a resource.',
        ),
        'expirationTime?': type('string').describe(
          'Time of expiration for this note. Empty if note does not expire.',
        ),
        'intoto?': InTotoSchema.describe('A note describing an in-toto link.'),
        'kind?': type(
          "'NOTE_KIND_UNSPECIFIED' | 'VULNERABILITY' | 'BUILD' | 'IMAGE' | 'PACKAGE' | 'DEPLOYMENT' | 'DISCOVERY' | 'ATTESTATION' | 'INTOTO' | 'SBOM' | 'SPDX_PACKAGE' | 'SPDX_FILE' | 'SPDX_RELATIONSHIP' | 'VULNERABILITY_ASSESSMENT' | 'SBOM_REFERENCE'",
        ).describe(
          'Output only. The type of analysis. This field can be used as a filter in list requests.',
        ),
        'longDescription?': type('string').describe('A detailed description of this note.'),
        'name?': type('string').describe(
          'Output only. The name of the note in the form of `projects/[PROVIDER_ID]/notes/[NOTE_ID]`.',
        ),
        'package?': PackageSchema.describe(
          'A note describing a package hosted by various package managers.',
        ),
        'relatedNoteNames?': type('string[]').describe('Other notes related to this note.'),
        'relatedUrl?': type(RelatedUrlSchema).array().describe('URLs associated with this note.'),
        'sbom?': DocumentNoteSchema.describe('A note describing a software bill of materials.'),
        'sbomReference?': SBOMReferenceNoteSchema.describe('A note describing an SBOM reference.'),
        'shortDescription?': type('string').describe('A one sentence description of this note.'),
        'spdxFile?': FileNoteSchema.describe('A note describing an SPDX File.'),
        'spdxPackage?': PackageInfoNoteSchema.describe('A note describing an SPDX Package.'),
        'spdxRelationship?': RelationshipNoteSchema.describe('A note describing an SPDX File.'),
        'updateTime?': type('string').describe(
          'Output only. The time this note was last updated. This field can be used as a filter in list requests.',
        ),
        'vulnerability?': VulnerabilitySchema.describe(
          'A note describing a package vulnerability.',
        ),
        'vulnerabilityAssessment?': VulnerabilityAssessmentNoteSchema.describe(
          'A note describing a vulnerability assessment.',
        ),
      }),
    )
    .output(NoteSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1beta1ParentNotesBatchCreate: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'notes?': type({ '[string]': NoteSchema }).describe(
          'Required. The notes to create, the key is expected to be the note ID. Max allowed length is 1000.',
        ),
      }),
    )
    .output(BatchCreateNotesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1beta1ParentOccurrences: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'filter?': 'string',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(ListOccurrencesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1beta1ParentOccurrences: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'attestation?': DetailsSchema.describe('Describes an attestation of an artifact.'),
        'build?': GrafeasV1beta1BuildDetailsSchema.describe('Describes a verifiable build.'),
        'createTime?': type('string').describe(
          'Output only. The time this occurrence was created.',
        ),
        'deployment?': GrafeasV1beta1DeploymentDetailsSchema.describe(
          'Describes the deployment of an artifact on a runtime.',
        ),
        'derivedImage?': GrafeasV1beta1ImageDetailsSchema.describe(
          'Describes how this resource derives from the basis in the associated note.',
        ),
        'discovered?': GrafeasV1beta1DiscoveryDetailsSchema.describe(
          'Describes when a resource was discovered.',
        ),
        'envelope?': EnvelopeSchema.describe('https://github.com/secure-systems-lab/dsse'),
        'installation?': GrafeasV1beta1PackageDetailsSchema.describe(
          'Describes the installation of a package on the linked resource.',
        ),
        'intoto?': GrafeasV1beta1IntotoDetailsSchema.describe('Describes a specific in-toto link.'),
        'kind?': type(
          "'NOTE_KIND_UNSPECIFIED' | 'VULNERABILITY' | 'BUILD' | 'IMAGE' | 'PACKAGE' | 'DEPLOYMENT' | 'DISCOVERY' | 'ATTESTATION' | 'INTOTO' | 'SBOM' | 'SPDX_PACKAGE' | 'SPDX_FILE' | 'SPDX_RELATIONSHIP' | 'VULNERABILITY_ASSESSMENT' | 'SBOM_REFERENCE'",
        ).describe(
          'Output only. This explicitly denotes which of the occurrence details are specified. This field can be used as a filter in list requests.',
        ),
        'name?': type('string').describe(
          'Output only. The name of the occurrence in the form of `projects/[PROJECT_ID]/occurrences/[OCCURRENCE_ID]`.',
        ),
        'noteName?': type('string').describe(
          'Required. Immutable. The analysis note associated with this occurrence, in the form of `projects/[PROVIDER_ID]/notes/[NOTE_ID]`. This field can be used as a filter in list requests.',
        ),
        'remediation?': type('string').describe(
          'A description of actions that can be taken to remedy the note.',
        ),
        'resource?': ResourceSchema.describe(
          'Required. Immutable. The resource for which the occurrence applies.',
        ),
        'sbom?': DocumentOccurrenceSchema.describe(
          'Describes a specific software bill of materials document.',
        ),
        'sbomReference?': SBOMReferenceOccurrenceSchema.describe(
          'Describes a specific SBOM reference occurrences.',
        ),
        'spdxFile?': FileOccurrenceSchema.describe('Describes a specific SPDX File.'),
        'spdxPackage?': PackageInfoOccurrenceSchema.describe('Describes a specific SPDX Package.'),
        'spdxRelationship?': RelationshipOccurrenceSchema.describe(
          'Describes a specific SPDX Relationship.',
        ),
        'updateTime?': type('string').describe(
          'Output only. The time this occurrence was last updated.',
        ),
        'vulnerability?': GrafeasV1beta1VulnerabilityDetailsSchema.describe(
          'Describes a security vulnerability.',
        ),
      }),
    )
    .output(OccurrenceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1beta1ParentOccurrencesBatchCreate: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'occurrences?': type(OccurrenceSchema)
          .array()
          .describe('Required. The occurrences to create. Max allowed length is 1000.'),
      }),
    )
    .output(BatchCreateOccurrencesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1beta1ParentOccurrencesVulnerabilitySummary: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'filter?': 'string',
      }),
    )
    .output(VulnerabilityOccurrencesSummarySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1beta1ResourceGetIamPolicy: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        resource: 'string',
        'options?': GetPolicyOptionsSchema.describe(
          'OPTIONAL: A `GetPolicyOptions` object for specifying options to `GetIamPolicy`.',
        ),
      }),
    )
    .output(PolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1beta1ResourceSetIamPolicy: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        resource: 'string',
        'policy?': PolicySchema.describe(
          'REQUIRED: The complete policy to be applied to the `resource`. The size of the policy is limited to a few 10s of KB. An empty policy is a valid policy but certain Google Cloud services (such as Projects) might reject them.',
        ),
      }),
    )
    .output(PolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1beta1ResourceTestIamPermissions: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        resource: 'string',
        'permissions?': type('string[]').describe(
          'The set of permissions to check for the `resource`. Permissions with wildcards (such as `*` or `storage.*`) are not allowed. For more information see [IAM Overview](https://cloud.google.com/iam/docs/overview#permissions).',
        ),
      }),
    )
    .output(TestIamPermissionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
