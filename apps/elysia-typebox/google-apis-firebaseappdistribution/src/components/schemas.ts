import { t } from 'elysia'

export const GdataBlobstore2InfoSchema = t.Object(
  {
    blobGeneration: t.Optional(t.String({ description: 'The blob generation id.' })),
    blobId: t.Optional(
      t.String({ description: 'The blob id, e.g., /blobstore/prod/playground/scotty' }),
    ),
    downloadReadHandle: t.Optional(
      t.String({
        format: 'byte',
        description:
          'Read handle passed from Bigstore -> Scotty for a GCS download. This is a signed, serialized blobstore2.ReadHandle proto which must never be set outside of Bigstore, and is not applicable to non-GCS media downloads.',
      }),
    ),
    readToken: t.Optional(
      t.String({
        description:
          'The blob read token. Needed to read blobs that have not been replicated. Might not be available until the final call.',
      }),
    ),
    uploadMetadataContainer: t.Optional(
      t.String({
        format: 'byte',
        description:
          'Metadata passed from Blobstore -> Scotty for a new GCS upload. This is a signed, serialized blobstore2.BlobMetadataContainer proto which must never be consumed outside of Bigstore, and is not applicable to non-GCS media uploads.',
      }),
    ),
  },
  { description: 'Information to read/write to blobstore2.' },
)

export const GdataObjectIdSchema = t.Object(
  {
    bucketName: t.Optional(
      t.String({ description: 'The name of the bucket to which this object belongs.' }),
    ),
    generation: t.Optional(
      t.String({
        description:
          'Generation of the object. Generations are monotonically increasing across writes, allowing them to be be compared to determine which generation is newer. If this is omitted in a request, then you are requesting the live object. See http://go/bigstore-versions',
      }),
    ),
    objectName: t.Optional(t.String({ description: 'The name of the object.' })),
  },
  {
    description:
      'This is a copy of the tech.blob.ObjectId proto, which could not be used directly here due to transitive closure issues with JavaScript support; see http://b/8801763.',
  },
)

export const GdataCompositeMediaSchema = t.Object(
  {
    blobRef: t.Optional(
      t.String({
        format: 'byte',
        description:
          'Blobstore v1 reference, set if reference_type is BLOBSTORE_REF This should be the byte representation of a blobstore.BlobRef. Since Blobstore is deprecating v1, use blobstore2_info instead. For now, any v2 blob will also be represented in this field as v1 BlobRef.',
      }),
    ),
    blobstore2Info: t.Optional(GdataBlobstore2InfoSchema),
    cosmoBinaryReference: t.Optional(
      t.String({
        format: 'byte',
        description:
          "A binary data reference for a media download. Serves as a technology-agnostic binary reference in some Google infrastructure. This value is a serialized storage_cosmo.BinaryReference proto. Storing it as bytes is a hack to get around the fact that the cosmo proto (as well as others it includes) doesn't support JavaScript. This prevents us from including the actual type of this field.",
      }),
    ),
    crc32cHash: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description: 'crc32.c hash for the payload.',
      }),
    ),
    inline: t.Optional(
      t.String({ format: 'byte', description: 'Media data, set if reference_type is INLINE' }),
    ),
    length: t.Optional(t.String({ description: 'Size of the data, in bytes' })),
    md5Hash: t.Optional(t.String({ format: 'byte', description: 'MD5 hash for the payload.' })),
    objectId: t.Optional(GdataObjectIdSchema),
    path: t.Optional(t.String({ description: 'Path to the data, set if reference_type is PATH' })),
    referenceType: t.Optional(
      t.UnionEnum(['PATH', 'BLOB_REF', 'INLINE', 'BIGSTORE_REF', 'COSMO_BINARY_REFERENCE'], {
        description: 'Describes what the field reference contains.',
        default: undefined,
      }),
    ),
    sha1Hash: t.Optional(t.String({ format: 'byte', description: 'SHA-1 hash for the payload.' })),
  },
  {
    description:
      'A sequence of media data references representing composite data. Introduced to support Bigstore composite objects. For details, visit http://go/bigstore-composites.',
  },
)

export const GdataContentTypeInfoSchema = t.Object(
  {
    bestGuess: t.Optional(
      t.String({ description: "Scotty's best guess of what the content type of the file is." }),
    ),
    fromBytes: t.Optional(
      t.String({
        description:
          'The content type of the file derived by looking at specific bytes (i.e. "magic bytes") of the actual file.',
      }),
    ),
    fromFileName: t.Optional(
      t.String({
        description:
          'The content type of the file derived from the file extension of the original file name used by the client.',
      }),
    ),
    fromHeader: t.Optional(
      t.String({
        description:
          'The content type of the file as specified in the request headers, multipart headers, or RUPIO start request.',
      }),
    ),
    fromUrlPath: t.Optional(
      t.String({
        description:
          'The content type of the file derived from the file extension of the URL path. The URL path is assumed to represent a file name (which is typically only true for agents that are providing a REST API).',
      }),
    ),
  },
  {
    description:
      "Detailed Content-Type information from Scotty. The Content-Type of the media will typically be filled in by the header or Scotty's best_guess, but this extended information provides the backend with more information so that it can make a better decision if needed. This is only used on media upload requests from Scotty.",
  },
)

export const GdataDiffChecksumsResponseSchema = t.Object(
  {
    checksumsLocation: t.Optional(GdataCompositeMediaSchema),
    chunkSizeBytes: t.Optional(
      t.String({ description: 'The chunk size of checksums. Must be a multiple of 256KB.' }),
    ),
    objectLocation: t.Optional(GdataCompositeMediaSchema),
    objectSizeBytes: t.Optional(t.String({ description: 'The total size of the server object.' })),
    objectVersion: t.Optional(
      t.String({
        description: 'The object version of the object the checksums are being returned for.',
      }),
    ),
  },
  {
    description:
      'Backend response for a Diff get checksums response. For details on the Scotty Diff protocol, visit http://go/scotty-diff-protocol.',
  },
)

export const GdataDiffDownloadResponseSchema = t.Object(
  { objectLocation: t.Optional(GdataCompositeMediaSchema) },
  {
    description:
      'Backend response for a Diff download response. For details on the Scotty Diff protocol, visit http://go/scotty-diff-protocol.',
  },
)

export const GdataDiffUploadRequestSchema = t.Object(
  {
    checksumsInfo: t.Optional(GdataCompositeMediaSchema),
    objectInfo: t.Optional(GdataCompositeMediaSchema),
    objectVersion: t.Optional(
      t.String({
        description:
          'The object version of the object that is the base version the incoming diff script will be applied to. This field will always be filled in.',
      }),
    ),
  },
  {
    description:
      'A Diff upload request. For details on the Scotty Diff protocol, visit http://go/scotty-diff-protocol.',
  },
)

export const GdataDiffUploadResponseSchema = t.Object(
  {
    objectVersion: t.Optional(
      t.String({
        description:
          'The object version of the object at the server. Must be included in the end notification response. The version in the end notification response must correspond to the new version of the object that is now stored at the server, after the upload.',
      }),
    ),
    originalObject: t.Optional(GdataCompositeMediaSchema),
  },
  {
    description:
      'Backend response for a Diff upload request. For details on the Scotty Diff protocol, visit http://go/scotty-diff-protocol.',
  },
)

export const GdataDiffVersionResponseSchema = t.Object(
  {
    objectSizeBytes: t.Optional(t.String({ description: 'The total size of the server object.' })),
    objectVersion: t.Optional(
      t.String({ description: 'The version of the object stored at the server.' }),
    ),
  },
  {
    description:
      'Backend response for a Diff get version response. For details on the Scotty Diff protocol, visit http://go/scotty-diff-protocol.',
  },
)

export const GdataDownloadParametersSchema = t.Object(
  {
    allowGzipCompression: t.Optional(
      t.Boolean({
        description:
          "A boolean to be returned in the response to Scotty. Allows/disallows gzip encoding of the payload content when the server thinks it's advantageous (hence, does not guarantee compression) which allows Scotty to GZip the response to the client.",
      }),
    ),
    ignoreRange: t.Optional(
      t.Boolean({
        description:
          'Determining whether or not Apiary should skip the inclusion of any Content-Range header on its response to Scotty.',
      }),
    ),
  },
  { description: 'Parameters specific to media downloads.' },
)

export const GdataMediaSchema = t.Object(
  {
    algorithm: t.Optional(
      t.String({
        description:
          'Deprecated, use one of explicit hash type fields instead. Algorithm used for calculating the hash. As of 2011/01/21, "MD5" is the only possible value for this field. New values may be added at any time.',
      }),
    ),
    bigstoreObjectRef: t.Optional(
      t.String({ format: 'byte', description: 'Use object_id instead.' }),
    ),
    blobRef: t.Optional(
      t.String({
        format: 'byte',
        description:
          'Blobstore v1 reference, set if reference_type is BLOBSTORE_REF This should be the byte representation of a blobstore.BlobRef. Since Blobstore is deprecating v1, use blobstore2_info instead. For now, any v2 blob will also be represented in this field as v1 BlobRef.',
      }),
    ),
    blobstore2Info: t.Optional(GdataBlobstore2InfoSchema),
    compositeMedia: t.Optional(
      t.Array(GdataCompositeMediaSchema, {
        description:
          'A composite media composed of one or more media objects, set if reference_type is COMPOSITE_MEDIA. The media length field must be set to the sum of the lengths of all composite media objects. Note: All composite media must have length specified.',
      }),
    ),
    contentType: t.Optional(t.String({ description: 'MIME type of the data' })),
    contentTypeInfo: t.Optional(GdataContentTypeInfoSchema),
    cosmoBinaryReference: t.Optional(
      t.String({
        format: 'byte',
        description:
          "A binary data reference for a media download. Serves as a technology-agnostic binary reference in some Google infrastructure. This value is a serialized storage_cosmo.BinaryReference proto. Storing it as bytes is a hack to get around the fact that the cosmo proto (as well as others it includes) doesn't support JavaScript. This prevents us from including the actual type of this field.",
      }),
    ),
    crc32cHash: t.Optional(
      t.Integer({
        format: 'uint32',
        maximum: 9007199254740991,
        description:
          'For Scotty Uploads: Scotty-provided hashes for uploads For Scotty Downloads: (WARNING: DO NOT USE WITHOUT PERMISSION FROM THE SCOTTY TEAM.) A Hash provided by the agent to be used to verify the data being downloaded. Currently only supported for inline payloads. Further, only crc32c_hash is currently supported.',
      }),
    ),
    diffChecksumsResponse: t.Optional(GdataDiffChecksumsResponseSchema),
    diffDownloadResponse: t.Optional(GdataDiffDownloadResponseSchema),
    diffUploadRequest: t.Optional(GdataDiffUploadRequestSchema),
    diffUploadResponse: t.Optional(GdataDiffUploadResponseSchema),
    diffVersionResponse: t.Optional(GdataDiffVersionResponseSchema),
    downloadParameters: t.Optional(GdataDownloadParametersSchema),
    filename: t.Optional(t.String({ description: 'Original file name' })),
    hash: t.Optional(
      t.String({
        description:
          'Deprecated, use one of explicit hash type fields instead. These two hash related fields will only be populated on Scotty based media uploads and will contain the content of the hash group in the NotificationRequest: http://cs/#google3/uploader/service/proto/upload_listener.proto&q=class:Hash Hex encoded hash value of the uploaded media.',
      }),
    ),
    hashVerified: t.Optional(
      t.Boolean({
        description:
          "For Scotty uploads only. If a user sends a hash code and the backend has requested that Scotty verify the upload against the client hash, Scotty will perform the check on behalf of the backend and will reject it if the hashes don't match. This is set to true if Scotty performed this verification.",
      }),
    ),
    inline: t.Optional(
      t.String({ format: 'byte', description: 'Media data, set if reference_type is INLINE' }),
    ),
    isPotentialRetry: t.Optional(
      t.Boolean({
        description:
          '|is_potential_retry| is set false only when Scotty is certain that it has not sent the request before. When a client resumes an upload, this field must be set true in agent calls, because Scotty cannot be certain that it has never sent the request before due to potential failure in the session state persistence.',
      }),
    ),
    length: t.Optional(t.String({ description: 'Size of the data, in bytes' })),
    md5Hash: t.Optional(
      t.String({ format: 'byte', description: 'Scotty-provided MD5 hash for an upload.' }),
    ),
    mediaId: t.Optional(
      t.String({
        format: 'byte',
        description:
          'Media id to forward to the operation GetMedia. Can be set if reference_type is GET_MEDIA.',
      }),
    ),
    objectId: t.Optional(GdataObjectIdSchema),
    path: t.Optional(t.String({ description: 'Path to the data, set if reference_type is PATH' })),
    referenceType: t.Optional(
      t.UnionEnum(
        [
          'PATH',
          'BLOB_REF',
          'INLINE',
          'GET_MEDIA',
          'COMPOSITE_MEDIA',
          'BIGSTORE_REF',
          'DIFF_VERSION_RESPONSE',
          'DIFF_CHECKSUMS_RESPONSE',
          'DIFF_DOWNLOAD_RESPONSE',
          'DIFF_UPLOAD_REQUEST',
          'DIFF_UPLOAD_RESPONSE',
          'COSMO_BINARY_REFERENCE',
          'ARBITRARY_BYTES',
        ],
        { description: 'Describes what the field reference contains.', default: undefined },
      ),
    ),
    sha1Hash: t.Optional(
      t.String({ format: 'byte', description: 'Scotty-provided SHA1 hash for an upload.' }),
    ),
    sha256Hash: t.Optional(
      t.String({ format: 'byte', description: 'Scotty-provided SHA256 hash for an upload.' }),
    ),
    timestamp: t.Optional(
      t.String({
        description:
          'Time at which the media data was last updated, in milliseconds since UNIX epoch',
      }),
    ),
    token: t.Optional(
      t.String({ description: 'A unique fingerprint/version id for the media data' }),
    ),
  },
  { description: 'A reference to data stored on the filesystem, on GFS or in blobstore.' },
)

export const GoogleFirebaseAppdistroV1TestCertificateSchema = t.Object(
  {
    hashMd5: t.Optional(
      t.String({
        description: 'Hex string of MD5 hash of the test certificate used to resign the AAB',
      }),
    ),
    hashSha1: t.Optional(
      t.String({
        description: 'Hex string of SHA1 hash of the test certificate used to resign the AAB',
      }),
    ),
    hashSha256: t.Optional(
      t.String({
        description: 'Hex string of SHA256 hash of the test certificate used to resign the AAB',
      }),
    ),
  },
  { description: 'App bundle test certificate' },
)

export const GoogleFirebaseAppdistroV1AabInfoSchema = t.Object(
  {
    integrationState: t.Optional(
      t.UnionEnum(
        [
          'AAB_INTEGRATION_STATE_UNSPECIFIED',
          'INTEGRATED',
          'PLAY_ACCOUNT_NOT_LINKED',
          'NO_APP_WITH_GIVEN_BUNDLE_ID_IN_PLAY_ACCOUNT',
          'APP_NOT_PUBLISHED',
          'AAB_STATE_UNAVAILABLE',
          'PLAY_IAS_TERMS_NOT_ACCEPTED',
        ],
        {
          description: 'App bundle integration state. Only valid for android apps.',
          default: undefined,
        },
      ),
    ),
    name: t.Optional(
      t.String({
        description:
          'The name of the `AabInfo` resource. Format: `projects/{project_number}/apps/{app}/aabInfo`',
      }),
    ),
    testCertificate: t.Optional(GoogleFirebaseAppdistroV1TestCertificateSchema),
  },
  { description: 'Android App Bundle (AAB) information for a Firebase app.' },
)

export const GoogleFirebaseAppdistroV1BatchAddTestersRequestSchema = t.Object(
  {
    emails: t.Optional(
      t.Array(t.String(), {
        description:
          'Required. The email addresses of the tester resources to create. A maximum of 999 and a minimum of 1 tester can be created in a batch.',
      }),
    ),
  },
  { description: 'The Request message for batch adding testers' },
)

export const GoogleFirebaseAppdistroV1TesterSchema = t.Object(
  {
    displayName: t.Optional(
      t.String({
        description:
          'The name of the tester associated with the Google account used to accept the tester invitation.',
      }),
    ),
    groups: t.Optional(
      t.Array(t.String(), {
        description: 'The resource names of the groups this tester belongs to.',
      }),
    ),
    lastActivityTime: t.ReadonlyOptional(
      t.String({
        description:
          "Output only. The time the tester was last active. This is the most recent time the tester installed one of the apps. If they've never installed one or if the release no longer exists, this is the time the tester was added to the project.",
        readOnly: true,
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'The name of the tester resource. Format: `projects/{project_number}/testers/{email_address}`',
      }),
    ),
  },
  { description: 'A person that can be invited to test apps in a Firebase project.' },
)

export const GoogleFirebaseAppdistroV1BatchAddTestersResponseSchema = t.Object(
  {
    testers: t.Optional(
      t.Array(GoogleFirebaseAppdistroV1TesterSchema, {
        description: 'The testers which are created and/or already exist',
      }),
    ),
  },
  { description: 'The Response message for `BatchAddTesters`.' },
)

export const GoogleFirebaseAppdistroV1BatchDeleteReleasesRequestSchema = t.Object(
  {
    names: t.Optional(
      t.Array(t.String(), {
        description:
          'Required. The names of the release resources to delete. Format: `projects/{project_number}/apps/{app_id}/releases/{release_id}` A maximum of 100 releases can be deleted per request.',
      }),
    ),
  },
  { description: 'The request message for `BatchDeleteReleases`.' },
)

export const GoogleFirebaseAppdistroV1BatchJoinGroupRequestSchema = t.Object(
  {
    createMissingTesters: t.Optional(
      t.Boolean({
        description:
          "Indicates whether to create tester resources based on `emails` if they don't exist yet.",
      }),
    ),
    emails: t.Optional(
      t.Array(t.String(), {
        description:
          'Required. The emails of the testers to be added to the group. A maximum of 999 and a minimum of 1 tester can be created in a batch.',
      }),
    ),
  },
  { description: 'The request message for `BatchJoinGroup`' },
)

export const GoogleFirebaseAppdistroV1BatchLeaveGroupRequestSchema = t.Object(
  {
    emails: t.Optional(
      t.Array(t.String(), {
        description:
          'Required. The email addresses of the testers to be removed from the group. A maximum of 999 and a minimum of 1 testers can be removed in a batch.',
      }),
    ),
  },
  { description: 'Request message for `BatchLeaveGroup`' },
)

export const GoogleFirebaseAppdistroV1BatchRemoveTestersRequestSchema = t.Object(
  {
    emails: t.Optional(
      t.Array(t.String(), {
        description:
          'Required. The email addresses of the tester resources to removed. A maximum of 999 and a minimum of 1 testers can be deleted in a batch.',
      }),
    ),
  },
  { description: 'The request message for `BatchRemoveTesters`.' },
)

export const GoogleFirebaseAppdistroV1BatchRemoveTestersResponseSchema = t.Object(
  { emails: t.Optional(t.Array(t.String(), { description: 'List of deleted tester emails' })) },
  { description: 'The response message for `BatchRemoveTesters`' },
)

export const GoogleFirebaseAppdistroV1DistributeReleaseRequestSchema = t.Object(
  {
    groupAliases: t.Optional(
      t.Array(t.String(), {
        description:
          'A list of group aliases (IDs) to be given access to this release. A combined maximum of 999 `testerEmails` and `groupAliases` can be specified in a single request.',
      }),
    ),
    testerEmails: t.Optional(
      t.Array(t.String(), {
        description:
          'A list of tester email addresses to be given access to this release. A combined maximum of 999 `testerEmails` and `groupAliases` can be specified in a single request.',
      }),
    ),
  },
  { description: 'The request message for `DistributeRelease`.' },
)

export const GoogleFirebaseAppdistroV1DistributeReleaseResponseSchema = t.Object(
  {},
  { description: 'The response message for `DistributeRelease`.' },
)

export const GoogleFirebaseAppdistroV1FeedbackReportSchema = t.Object(
  {
    createTime: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The time when the feedback report was created.',
        readOnly: true,
      }),
    ),
    firebaseConsoleUri: t.ReadonlyOptional(
      t.String({
        description: 'Output only. A link to the Firebase console displaying the feedback report.',
        readOnly: true,
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'The name of the feedback report resource. Format: `projects/{project_number}/apps/{app}/releases/{release}/feedbackReports/{feedback_report}`',
      }),
    ),
    screenshotUri: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. A signed link (which expires in one hour) that lets you directly download the screenshot.',
        readOnly: true,
      }),
    ),
    tester: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. The resource name of the tester who submitted the feedback report.',
        readOnly: true,
      }),
    ),
    text: t.ReadonlyOptional(
      t.String({ description: 'Output only. The text of the feedback report.', readOnly: true }),
    ),
  },
  { description: 'A feedback report submitted by a tester for a release.' },
)

export const GoogleFirebaseAppdistroV1GroupSchema = t.Object(
  {
    displayName: t.Optional(t.String({ description: 'Required. The display name of the group.' })),
    inviteLinkCount: t.ReadonlyOptional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Output only. The number of invite links for this group.',
        readOnly: true,
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'The name of the group resource. Format: `projects/{project_number}/groups/{group_alias}`',
      }),
    ),
    releaseCount: t.ReadonlyOptional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Output only. The number of releases this group is permitted to access.',
        readOnly: true,
      }),
    ),
    testerCount: t.ReadonlyOptional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Output only. The number of testers who are members of this group.',
        readOnly: true,
      }),
    ),
  },
  {
    description:
      'A group which can contain testers. A group can be invited to test apps in a Firebase project.',
  },
)

export const GoogleFirebaseAppdistroV1ListFeedbackReportsResponseSchema = t.Object(
  {
    feedbackReports: t.Optional(
      t.Array(GoogleFirebaseAppdistroV1FeedbackReportSchema, {
        description: 'The feedback reports',
      }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description:
          'A short-lived token, which can be sent as `pageToken` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      }),
    ),
  },
  { description: 'The response message for `ListFeedbackReports`.' },
)

export const GoogleFirebaseAppdistroV1ListGroupsResponseSchema = t.Object(
  {
    groups: t.Optional(
      t.Array(GoogleFirebaseAppdistroV1GroupSchema, { description: 'The groups listed.' }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description:
          'A short-lived token, which can be sent as `pageToken` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      }),
    ),
  },
  { description: 'The response message for `ListGroups`.' },
)

export const GoogleFirebaseAppdistroV1ReleaseNotesSchema = t.Object(
  { text: t.Optional(t.String({ description: 'The text of the release notes.' })) },
  { description: 'Notes that belong to a release.' },
)

export const GoogleFirebaseAppdistroV1ReleaseSchema = t.Object(
  {
    binaryDownloadUri: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. A signed link (which expires in one hour) to directly download the app binary (IPA/APK/AAB) file.',
        readOnly: true,
      }),
    ),
    buildVersion: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. Build version of the release. For an Android release, the build version is the `versionCode`. For an iOS release, the build version is the `CFBundleVersion`.',
        readOnly: true,
      }),
    ),
    createTime: t.ReadonlyOptional(
      t.String({ description: 'Output only. The time the release was created.', readOnly: true }),
    ),
    displayVersion: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. Display version of the release. For an Android release, the display version is the `versionName`. For an iOS release, the display version is the `CFBundleShortVersionString`.',
        readOnly: true,
      }),
    ),
    firebaseConsoleUri: t.ReadonlyOptional(
      t.String({
        description: 'Output only. A link to the Firebase console displaying a single release.',
        readOnly: true,
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'The name of the release resource. Format: `projects/{project_number}/apps/{app_id}/releases/{release_id}`',
      }),
    ),
    releaseNotes: t.Optional(GoogleFirebaseAppdistroV1ReleaseNotesSchema),
    testingUri: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. A link to the release in the tester web clip or Android app that lets testers (which were granted access to the app) view release notes and install the app onto their devices.',
        readOnly: true,
      }),
    ),
  },
  { description: 'A release of a Firebase app.' },
)

export const GoogleFirebaseAppdistroV1ListReleasesResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(
      t.String({
        description:
          'A short-lived token, which can be sent as `pageToken` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      }),
    ),
    releases: t.Optional(
      t.Array(GoogleFirebaseAppdistroV1ReleaseSchema, { description: 'The releases' }),
    ),
  },
  { description: 'The response message for `ListReleases`.' },
)

export const GoogleFirebaseAppdistroV1ListTestersResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(
      t.String({
        description:
          'A short-lived token, which can be sent as `pageToken` to retrieve the next page. If this field is omitted, there are no subsequent pages.',
      }),
    ),
    testers: t.Optional(
      t.Array(GoogleFirebaseAppdistroV1TesterSchema, { description: 'The testers listed.' }),
    ),
  },
  { description: 'The response message for `ListTesters`.' },
)

export const GoogleFirebaseAppdistroV1UploadReleaseMetadataSchema = t.Object(
  {},
  { description: 'Operation metadata for `UploadRelease`.' },
)

export const GoogleFirebaseAppdistroV1UploadReleaseRequestSchema = t.Object(
  { blob: t.Optional(GdataMediaSchema) },
  { description: 'Request message for `UploadRelease`.' },
)

export const GoogleFirebaseAppdistroV1UploadReleaseResponseSchema = t.Object(
  {
    release: t.Optional(GoogleFirebaseAppdistroV1ReleaseSchema),
    result: t.Optional(
      t.UnionEnum(
        [
          'UPLOAD_RELEASE_RESULT_UNSPECIFIED',
          'RELEASE_CREATED',
          'RELEASE_UPDATED',
          'RELEASE_UNMODIFIED',
        ],
        { description: 'Result of upload release.', default: undefined },
      ),
    ),
  },
  { description: 'Response message for `UploadRelease`.' },
)

export const GoogleLongrunningCancelOperationRequestSchema = t.Object(
  {},
  { description: 'The request message for Operations.CancelOperation.' },
)

export const GoogleRpcStatusSchema = t.Object(
  {
    code: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The status code, which should be an enum value of google.rpc.Code.',
      }),
    ),
    details: t.Optional(
      t.Array(t.Record(t.String(), t.Unknown()), {
        description:
          'A list of messages that carry the error details. There is a common set of message types for APIs to use.',
      }),
    ),
    message: t.Optional(
      t.String({
        description:
          'A developer-facing error message, which should be in English. Any user-facing error message should be localized and sent in the google.rpc.Status.details field, or localized by the client.',
      }),
    ),
  },
  {
    description:
      'The `Status` type defines a logical error model that is suitable for different programming environments, including REST APIs and RPC APIs. It is used by [gRPC](https://github.com/grpc). Each `Status` message contains three pieces of data: error code, error message, and error details. You can find out more about this error model and how to work with it in the [API Design Guide](https://cloud.google.com/apis/design/errors).',
  },
)

export const GoogleLongrunningOperationSchema = t.Object(
  {
    done: t.Optional(
      t.Boolean({
        description:
          'If the value is `false`, it means the operation is still in progress. If `true`, the operation is completed, and either `error` or `response` is available.',
      }),
    ),
    error: t.Optional(GoogleRpcStatusSchema),
    metadata: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description:
          'Service-specific metadata associated with the operation. It typically contains progress information and common metadata such as create time. Some services might not provide such metadata. Any method that returns a long-running operation should document the metadata type, if any.',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'The server-assigned name, which is only unique within the same service that originally returns it. If you use the default HTTP mapping, the `name` should be a resource name ending with `operations/{unique_id}`.',
      }),
    ),
    response: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description:
          'The normal response of the operation in case of success. If the original method returns no data on success, such as `Delete`, the response is `google.protobuf.Empty`. If the original method is standard `Get`/`Create`/`Update`, the response should be the resource. For other methods, the response should have the type `XxxResponse`, where `Xxx` is the original method name. For example, if the original method name is `TakeSnapshot()`, the inferred response type is `TakeSnapshotResponse`.',
      }),
    ),
  },
  {
    description:
      'This resource represents a long-running operation that is the result of a network API call.',
  },
)

export const GoogleLongrunningListOperationsResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(t.String({ description: 'The standard List next-page token.' })),
    operations: t.Optional(
      t.Array(GoogleLongrunningOperationSchema, {
        description: 'A list of operations that matches the specified filter in the request.',
      }),
    ),
  },
  { description: 'The response message for Operations.ListOperations.' },
)

export const GoogleLongrunningWaitOperationRequestSchema = t.Object(
  {
    timeout: t.Optional(
      t.String({
        description:
          'The maximum duration to wait before timing out. If left blank, the wait will be at most the time permitted by the underlying HTTP/RPC protocol. If RPC context deadline is also specified, the shorter one will be used.',
      }),
    ),
  },
  { description: 'The request message for Operations.WaitOperation.' },
)

export const GoogleProtobufEmptySchema = t.Object(
  {},
  {
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  },
)
